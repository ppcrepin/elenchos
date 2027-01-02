# La sortie sur l'App Store : les textes juridiques et les réponses à Apple

*21 décembre 2026. Juridique, avec UX pour les mots à l'écran. Ce document applique D-075 : publication en votre nom propre, sans la mise à niveau prévue avant le public. Relu par Cohérence (« compatible avec réserves », 13 écarts) et par le Vérificateur (« OK avec corrections », 14 corrections). Corrections appliquées le même jour, avec les arbitrages de l'orchestrateur ; pas de seconde relecture. Aucun fichier du code n'est modifié ici. Mis à jour le soir même d'après les relectures finales (`docs/etape-6/rapports/sortie-coherence-finale.md`, `sortie-verification-finale.md`) : les quatre choix tranchés par D-076, l'iPad et la France (D-077, points 2 et 10), la vidéo du parcours du relecteur, l'étape 1 des notes à Apple. Mis à jour une seconde fois le soir même d'après `rapports/sortie-juridique-n6.md` : la carte (« dessinent ») et la partie 2.1, alignée mot pour mot sur l'application. Réaligné le 23 décembre 2026 au soir par UX et Back-end (« Pour vous », la pièce jointe ; « Limites », risque 2) : la vidéo se filme avec un compte de passage créé avec Google, sans effacer votre compte (par délégation, D-102 point 1 ; `docs/etape-6/rapports/pere-plus-tot-video-sans-effacer.md`). Modifie D-098 point 1 pour la vidéo. Relu par Cohérence le 23 décembre au soir (`docs/etape-6/rapports/video-apple-sans-effacer-coherence.md`, compatible avec réserves) ; corrections appliquées le même soir (en-tête, « Limites », risque 8) ; relu par le Vérificateur le 23 décembre au soir (`rapports/guides-sans-effacer-verificateur.md`, OK avec corrections).*

*Mis à jour le 22 décembre 2026 d'après l'avis de Juridique sur les proches dans TestFlight (`rapports/testflight-proches-juridique.md`, 1.1, option (c)) : la ligne TestFlight est retirée de 2.1 et n'est jamais posée dans l'application ; les testeurs sont informés par TestFlight lui-même (2.2, 2.4). Plus bas, dans « Décisions antérieures touchées », la mention de `testflight-juridique.md`, 1.6 (« une ligne conditionnelle ») se lit donc ainsi : aucun ajout sur TestFlight n'entre dans N6.*

*Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), compatible avec réserves, corrections appliquées.*

*Mis à jour le 23 décembre 2026 d'après la note de Front-end (revue de code de « Ta journée et Moi », constat 5) et l'avis de Juridique. Le portrait du joueur, montré dans Moi depuis « Moi, réduit », passe au présent : « En bref, pour l'équipe » ; 1.1, « Pourquoi ces changements » ; 2.2 ; « À tester avec de vraies personnes ». Ce que le cercle en verra reste au futur. « Ce qui est gardé » (2.1, et `REGLAGES.n6` mot pour mot) gagne une ligne sur ce que le joueur a déjà vu. Elle couvre la marque de la barre pleine (table `vu`, objet `barre_pleine`, sans date ni heure) et les cinq autres objets « déjà vu », qui n'y étaient pas nommés. La carte ne change pas : aucun accord à redonner.*

*Mis à jour le 26 décembre 2026 d'après D-163 (points 1 et 2). Quatre lignes de « Qui, durée, droits » changent, dans 2.1 et dans `REGLAGES.n6`, mot pour mot. « Qui voit quoi » : la base s'ouvre aussi « si la loi nous y oblige », et l'on ne donne alors que ce qui est demandé. « Combien de temps » : le jeu n'écrit jamais lui-même l'empreinte de l'adresse internet ; l'hébergeur garde un an le journal des demandes, avec cette adresse, et un an le journal du jeu. « Où, et chez qui » : la ligne de Scalingo devient trois lignes, qui disent ce que note son journal, d'après sa documentation. Les mots sont de Juridique (`rapports/qui-duree-droits-scalingo-base-juridique.md`), corrigés après Cohérence, le Vérificateur et UX (`rapports/qui-duree-droits-coherence.md`, `qui-duree-droits-verificateur.md`, `qui-duree-droits-ux.md`). Ils sont posés avec la taille fixe des demandes et des réponses, sans laquelle « jamais ce qu'elle a répondu » serait trompeur. La carte ne change pas : aucun accord à redonner (Juridique, même rapport, partie 4).*

*Juridique n'est pas avocat. Ce document rend la publication aussi sûre et honnête que possible, sans frais. Il ne remplace pas la relecture d'avocat que D-044 prévoyait et que D-075 reporte.*

---

## Pour vous (une page)

### Ce qui change pour les joueurs

1. **Une nouvelle carte d'accord** remplace celle du test. Chaque joueur, ancien ou nouveau, l'accepte avant sa réponse suivante. Elle ne parle plus de test. Elle dit que le cercle verra le portrait, et que les réponses ne vont à aucune IA.
2. **« Qui, durée, droits » devient la politique de confidentialité publique du jeu.** Les données sont gardées tant que le compte existe, effacées après 12 mois sans ouverture, et effaçables à tout moment.
3. **Votre nom apparaît comme éditeur du jeu, avec votre adresse personnelle comme contact** (D-076, point 4). Votre adresse postale et votre téléphone restent privés (D-076, point 3).
4. **L'âge minimum : 15 ans et plus.** L'App Store affiche 16+ (D-076, point 1).

### En bref : trois engagements que vous prenez en validant ces textes

- **Prévenir les joueurs dans le jeu au moins un mois avant un arrêt d'Elenchos.** Cela coûte un mois d'hébergement de plus, environ 26 € au tarif actuel.
- **Répondre sous un mois** à chaque demande reçue à l'adresse de contact. C'est le délai de la loi (RGPD, art. 12.3).
- **Laisser effacer un compte après 12 mois sans ouverture, sans e-mail d'avertissement.** Vous aviez choisi un e-mail envoyé 30 jours avant (D-045). Il est impossible : le jeu ne garde aucune adresse.

Deux habitudes en plus, proposées par l'équipe (aucune décision ne les prévoyait) :
- corriger au plus vite une erreur signalée dans un texte, en visant 24 heures ;
- proposée le 26 décembre 2026 : chaque trimestre (début janvier, avril, juillet et octobre), effacer de la boîte de contact les échanges sur Elenchos dont le dernier message a plus de 8 mois, puis vider la corbeille. Aucun message n'y reste alors plus d'un an après la réponse, comme la page le promet, même avec quelques semaines de retard. Pour que ce soit rapide : ranger sous une même étiquette, par exemple « Elenchos », chaque message reçu au sujet du jeu, quand vous y répondez, et poser un rappel dans votre agenda. Premier rappel : début avril 2027.

### Les quatre choix : tranchés

Tranché le 21 décembre 2026 (D-076) : 15 ans et plus, note 16+ sur l'App Store ; lancement discret jusqu'au 2 mai 2027 ; « not a trader » ; adresse personnelle, posée par vous chez l'hébergeur, jamais dans le dépôt.

### Ce que vous ferez vous-même dans App Store Connect

Le détail est dans la partie 4. Les noms des menus sont donnés de mémoire et peuvent varier légèrement.

- [ ] **Confidentialité de l'app (« App Privacy »)** : répondre « Yes » à la collecte, puis déclarer les cinq types de données du tableau 4.1. Tous sont « liés à la personne », aucun ne sert au pistage.
- [ ] **Adresse de la politique de confidentialité** : `https://{adresse du jeu}/confidentialite`. Mettre la même page en « Support URL ».
- [ ] **Classement par âge** : les réponses du tableau 4.2. Puis « Override to Higher Age Rating » : 16+ (D-076, point 1). « Made for Kids » : non.
- [ ] **Statut de commerçant (DSA)** : « This is not a trader account » (D-076, point 3).
- [ ] **Chiffrement** : rien à faire, le réglage est déjà dans l'application. Si la question apparaît : « None of the algorithms mentioned above ».
- [ ] **Droits sur le contenu (« Content Rights »)** : « Yes », puis « I have the necessary rights ».
- [ ] **Disponibilité** : la France seulement (D-077, point 10, à ratifier). Décocher le Mac et l'Apple Vision Pro : le jeu y montre un écran de refus.
- [ ] **Informations pour la relecture (« App Review Information »)** : coller les notes de la partie 5, version A ou B, comme l'équipe vous le dit, avec le lien de relecture qu'elle vous fabrique. « Sign-in required » : décoché ; les notes expliquent que le compte se crée avec Apple. Vos coordonnées de contact ne sont vues que par Apple. En pièce jointe, si la page le permet : les quatre vidéos que vous enregistrez vous-même. Ce sont le parcours du relecteur en deux parties, la révélation, puis « Quitter » et « Tout effacer » (`pas-a-pas-app-store.md`, 3.8 ; fiche technique, partie 5, point 4).
- [ ] **Description** : ajouter « Elenchos n'est pas lié à l'Assemblée nationale. » Aucun nom ni visage de député, de candidat ou de parti sur les captures d'écran.

---

*La suite du document est pour l'équipe.*

**Comment lire les sources.**
- « Vérifié » : lu ce jour sur une page d'Apple (liste en fin de document).
- « Recherche » : relevé par un moteur de recherche, sans la page d'origine.
- « De mémoire » : non revérifié.

Légifrance, la CNIL et les sites d'avocats sont hors du réseau de cette session : aucun texte de loi n'a pu être lu à la source.

**En bref, pour l'équipe.**
- La carte et « Qui, durée, droits » sont écrites pour le jeu entier, mises à jour des deux premières semaines comprises. Depuis le jeu entier (D-110 point 1), ce que le cercle voit du portrait, les tempéraments et le Pas de Côté sont dans la première version, et « Qui, durée, droits » le dit au présent (2.1, réaligné le 26 décembre 2026). Restent au futur les totaux tirés des réponses, que le jeu ne calcule pas encore, et le code par e-mail, tant que sa voie est éteinte. La carte n'aura donc pas à changer une seconde fois, ce qui ferait redonner leur accord à tous les joueurs.
- Trois promesses demandent du code pour rester vraies (partie 2.3) : l'effacement après 12 mois sans ouverture, le ménage du journal des effacements, et l'écran qui annonce un arrêt un mois avant. Il faut aussi un petit lien « Signaler un problème ».
- Côté Apple, la règle 5.1.1 (ix) reste le premier risque de refus, mais ce n'est pas le seul : le classement est dans « Limites ». La règle d'âge d'Apple conduit, par prudence, à afficher 16+, puisque le jeu garde « 15 ans et plus » (D-076, point 1). Sur l'iPad, le jeu s'ouvre maintenant en mode iPhone (D-077, point 2, à ratifier). Il reste à l'essayer sur un vrai iPad avant l'envoi.

---

## 1. La carte d'accord, version publique

### 1.1 Le texte, prêt à poser

Elle remplace la carte de test de D-061, comme D-075 le prévoit.

> **Avant ta première réponse**
>
> Tes réponses révèlent tes opinions politiques. Elles servent au jeu : le lendemain, ton cercle essaie de deviner qui a répondu quoi. À 18h, il découvre lesquelles étaient de toi. Elles dessinent aussi ton portrait, que ton cercle verra.
>
> Seul ton cercle les voit, et tes trois premières vont aussi aux proches que tu invites. Hors de ton cercle, elles ne serviront qu'à des totaux sans nom. Elles ne sont jamais vendues, ni confiées à une IA. Tu peux tout effacer, quand tu veux.
>
> Elenchos est publié à titre personnel par {responsable}.
>
> [ J'ai 15 ans ou plus, j'accepte ] · [ Non merci ] · Qui, durée, droits

- **Le bouton** : « J'ai 15 ans ou plus, j'accepte » (D-076, point 1).
- **Le blanc `{responsable}`** est rempli par le réglage RESPONSABLE (prénom et nom), saisi chez l'hébergeur. Le nom n'est jamais écrit dans le dépôt (`jeu/src/serveur/accord.ts`).
- **Longueur** (paragraphes seuls, sans le titre ni le bouton, `{responsable}` compté pour un mot) : 91 mots, contre 74 pour la carte de test. La version relue en comptait 89 : la phrase des totaux, reformulée, en prend deux ; les temps des verbes n'en changent aucun.

**Ce qui change, en quatre points.**
1. La dernière ligne : « Version de test… Tout peut être effacé à la fin » devient le nom de qui publie le jeu (D-075).
2. « Ton portrait se dessine » devient « Elles dessinent aussi ton portrait, que ton cercle verra ».
3. Ajout : « Hors de ton cercle, elles ne serviront qu'à des totaux sans nom ».
4. Ajout : « ni confiées à une IA ».

**Pourquoi ces changements.**
- **Le portrait** : un accord explicite (RGPD, art. 9.2.a) n'est éclairé que si l'on sait qui verra les données. Or le portrait est un profil politique montré à des proches, et « Ton portrait se dessine » ne le disait pas. « Dessinent » est au présent : dès l'entrée, le portrait entier est calculé, et le joueur le voit dans Moi (D-077, point 9 ; « Moi, réduit », 23 décembre 2026). « Verra » est au futur : le cercle ne voit encore aucun portrait, et cet écran arrive avec une mise à jour (D-075). Le futur reste juste ensuite, puisqu'une réponse n'est vue par le cercle qu'après sa révélation. La carte n'aura pas à changer.
- **Les totaux sans nom** : la part de « aucune » (D-027) et les trois comptes de mi-bêta (D-052, point 2) seront tirés des réponses. Ils ne sont pas encore calculés (D-066, point 2 ; D-075). L'accord doit pourtant les couvrir dès maintenant. Sinon, le jour où on les allume, il faudrait une nouvelle carte, et l'accord de tous à redonner. Le futur dit qu'ils n'existent pas encore.
- **« ni confiées à une IA »** : c'est la garantie de D-043 (point 3) et de D-057 (point 5). Elle rassure là où l'inquiétude naît, puisque le jeu dit plus loin que ses textes sont rédigés avec une IA.

**Les deux mots qui manquaient** (`jeu/public/textes/entree.js`) :
- `apresRefusAvecSession` : « D'accord. Sans ton accord, tu ne peux pas répondre aux textes. » C'est une version courte de la proposition de Juridique ; elle convient.
- `droitsAVenir` : retiré. Le lien « Qui, durée, droits » de la carte ouvre N6 entier dans une feuille, sans session (`GET /api/droits` ; sortie-corrections-finales-code.md, tâche 3).

### 1.2 Où vit l'ancien texte (rien n'est modifié ici)

*Fait le 21 décembre 2026 (CONTRAT 2.3).*

| Fichier | Ce qu'il contient | À faire |
|---|---|---|
| `jeu/src/serveur/accord.ts`, `TEXTE_CARTE` | le titre et les trois paragraphes, dont « Version de test, tenue par {responsable}. Tout peut être effacé à la fin. » | Remplacer les paragraphes. L'empreinte change, ce qui crée une version marquée « nouvel accord » (P-34) : chaque compte redonne son accord avant sa réponse suivante. C'est voulu. |
| `jeu/public/textes/entree.js`, `carte.accepter` | « J'ai 15 ans ou plus, j'accepte » | Ne change pas (D-076, point 1). |
| `jeu/public/ecrans/entree.js`, ligne 224 | un commentaire qui cite le bouton | Suit le bouton. |
| `jeu/tests/socle/entree.test.ts`, ligne 157 | le troisième paragraphe attendu | Suit le texte. |
| `jeu/tests/navigateur/entree.test.ts`, lignes 32, 112, 115, 195 et 230 | « Version de test, tenue par Prénom Nom. » et le bouton | Suivent le texte. |
| `docs/etape-6/contenu-test.md`, annexe, N5 ; `docs/onboarding.md`, étape 3 | les versions précédentes | À marquer « remplacé par la version publique ». |

---

## 2. « Qui, durée, droits », version publique

### 2.1 Le texte, prêt à poser

Mis à jour le 21 décembre 2026 d'après sortie-juridique-confirmations.md, puis le soir d'après sortie-corrections-finales-code.md et sortie-juridique-n6.md : l'esquisse du portrait (D-077, point 9), « dix gestes », le nom exact du réglage des gestes, et trois retouches d'UX reportées.

Il garde la forme que lit le serveur : un titre, trois lignes « En bref », puis des sections faites d'un titre et de lignes (`REGLAGES.n6`, `jeu/public/textes/reglages.js`). Le même texte est publié à `/confidentialite` (travail 2-10). Les blancs restent les trois réglages déjà prévus : `{responsable}` (prénom et nom), `{prenom}` et `{contact}`. Une ligne entre crochets ne se pose que si sa condition est remplie.

Ce qui suit est, mot pour mot, le texte de `REGLAGES.n6`, retouches d'UX comprises. Seules diffèrent les apostrophes (droites ici, typographiques dans l'application), les espaces insécables (simples ici) et la ligne entre crochets, posée seulement quand sa condition est remplie.

*Réaligné le 26 décembre 2026 par Juridique, par copie du code (`jeu/public/textes/reglages.js`, `REGLAGES.n6`, lu sur la branche de travail) : depuis le jeu entier (D-110 point 1), ce texte était en retard sur l'application. Il disait encore au futur ce que le cercle voit du portrait (« Avec une prochaine mise à jour, ton cercle verra »), « Pour l'instant, personne d'autre que toi ne le voit », et il n'avait pas les lignes du jeu entier, écrites dans `mots-jeu-entier.md` (partie 10.1, relue par Cohérence et par le Vérificateur) puis posées dans le code, ni celle de la carte refusée (D-118 point 4). La page publique, fabriquée par le serveur à partir du code, était déjà juste. Le crochet de « Quitter » et l'exception de la ligne « tant que quelqu'un y est encore » (D-139 points 2 et 4) tombent : le code porte les deux. Aucun mot du jeu n'est changé ici.*

**Titre** : Qui, durée, droits

**En bref**
1. Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, ainsi que le portrait qu'elles dessinent, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit.
2. Elles sont gardées tant que ton compte existe. Tu peux tout effacer quand tu veux : Moi › Réglages › Tout effacer.
3. Elenchos est publié à titre personnel par {responsable}. Une question : {contact}.

**Qui**
- Elenchos est un jeu gratuit, publié à titre personnel par {responsable}. C'est {prenom} qui décide de ce que deviennent tes données, et qui en répond. Contact : {contact}.
- Ce texte est aussi publié sur le site d'Elenchos : c'est la politique de confidentialité du jeu.
- Si un changement touche à l'usage de tes réponses, on te redemandera ton accord avant.
- Si Elenchos passe un jour à une association ou à une société, on te le dira avant, et on te redemandera ton accord.

**Pourquoi**
- Tes données ne servent qu'à ce qui suit, et à rien d'autre.
- Faire tourner le jeu. Pour tes réponses, c'est avec ton accord, donné sur la carte avant ta première réponse : sans cet accord, tu ne peux pas jouer. Ton compte, lui, est nécessaire pour te fournir le jeu.
- Protéger le jeu, et compter des gestes pour savoir s'il marche. Ces deux usages reposent sur notre intérêt légitime, c'est-à-dire un besoin raisonnable du jeu qui ne passe pas avant tes droits. Tu peux refuser qu'on compte tes gestes : Moi › Réglages › Tes données › Compter mes gestes dans les totaux.
- Plus tard, quand les joueurs seront assez nombreux, deux sortes de totaux sans nom seront tirées des réponses, couvertes par ton accord. D'abord la part de « aucune de ces raisons » sur chaque texte, pour repérer un texte mal écrit. Ensuite, sur tous les joueurs à la fois, combien ont une position nette sur au moins une des huit tensions du portrait, un tempérament ou un Pas de Côté, pour régler les seuils du jeu. Ces totaux ne sont pas encore calculés.
- Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Tes tempéraments et ton Pas de Côté, s'il y en a un, sont tirés eux aussi de tes réponses. Ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté (voir « Qui voit quoi »). Ils ne servent qu'au jeu : aucune décision n'est prise à ton sujet à partir d'eux.
- Rien d'autre : tes données ne sont ni vendues, ni louées, ni utilisées pour de la publicité ou pour une autre activité. Elenchos n'a pas de publicité.

**Ce qui est gardé**
- Ton pseudo, et le nom de tes cercles.
- Une empreinte de l'identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l'identifiant. L'adresse e-mail elle-même ne sera jamais gardée.
- Ton accord : sa date et la version de la carte.
- Si tu n'as pas accepté une nouvelle carte d'accord, une marque qui le dit, pour ne plus t'envoyer de message. Elle est effacée dès que tu acceptes la carte.
- Tes réponses (chiffrées), tes devinettes, tes points et tes titres du dimanche.
- Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois.
- Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n'es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle.
- Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.
- Le Sans-Faute si tu l'obtiens, tes tempéraments, ton Pas de Côté s'il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens).
- Si tu l'acceptes, l'adresse technique où ton iPhone reçoit le message de 18h.
- Ce que tu fais dans le jeu (quand tu joues, si le message est arrivé) sert aussi à des totaux, jamais ce que tu réponds.
- Jamais ton nom, ta photo, ta date de naissance, ta localisation ni ton numéro de téléphone.
- Si ton entrée s'arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant.
- Si tu écris à {contact}, ton message et ton adresse restent dans cette boîte le temps de traiter ta demande, puis un an au plus, pour garder la trace de la réponse. Ils n'entrent jamais dans la base du jeu.

**Qui voit quoi**
- Le lendemain de ta réponse, des proches de ton cercle la voient sur une carte, sans ton nom, et essaient de deviner qu'elle est de toi. À 18h, ils découvrent si c'était toi.
- Si un proche te désigne sur une carte qui n'est pas la tienne, mais qui porte exactement ta réponse, la révélation lui dit que tu avais répondu la même chose.
- À 18h, ton cercle voit aussi la répartition des réponses du cercle sur le texte, c'est-à-dire combien ont choisi chaque position, sans les noms. Dans un petit cercle, elle peut laisser deviner qui a dit quoi, ou qui n'a pas répondu.
- Ton cercle voit si tu as déjà joué dans la journée, les titres du dimanche et Le Sans-Faute.
- Ton cercle voit aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d'après les réponses de ton entrée et celles déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l'annonce d'un « Pas de Côté » sur ce texte.
- Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu'à la révélation de 18h, un ou deux jours plus tard. En le comparant d'un soir à l'autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée.
- Dans Le Cercle, en touchant ton visage, un proche retrouve à tout moment celles de tes réponses déjà révélées qu'il avait attribuées à quelqu'un d'autre.
- Tes trois premières réponses : si tu es la première personne à rejoindre un cercle, la personne qui t'invite les devine à son tour, puis les découvre. Tant que le cercle a moins de trois membres, elle apprend aussi combien des siennes tu as trouvées. Quand tu invites quelqu'un, tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant même d'entrer dans le cercle.
- Si tu es dans plusieurs cercles (trois au plus), chacun voit de toi ce que disent ces règles, séparément. Un cercle que tu rejoins voit aussi ce que tes réponses d'avant ton arrivée ont déjà dessiné. Rien n'est jamais additionné ni partagé entre deux cercles.
- Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n'y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre », tant que quelqu'un y est encore. Ils ne sont plus rattachés à ton compte : tu ne les vois plus dans Moi. Le Pas de Côté, lui, y est effacé. Si personne d'autre n'y était, le cercle est effacé, avec ses titres.
- Personne d'autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse. La base n'est ouverte que pour réparer une panne, pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu, ou si la loi nous y oblige. On ne donne alors que ce qui est demandé.
- Ce que ton cercle a vu, il l'a vu : effacer ne l'enlève ni des mémoires ni des captures d'écran.
- Une capture de la révélation montre les réponses de tes proches : garde-la dans ton cercle.

**Ce qu'on compte**
- Des gestes, en totaux : combien ont fini leur entrée, combien ont joué avant 18h, si le message de 18h est arrivé, si les devinettes sont plus justes que le hasard. Jamais ce que tu réponds.
- [Tant que le jeu ne s'ouvre pas sur Mac] Sur un Mac, où le jeu ne s'ouvre pas, l'application compte seulement qu'elle a été ouverte, sans rien garder de la personne.
- Ces totaux ne sont jamais publiés. {prenom} les lit, et peut en montrer certains aux assistants d'IA qui l'aident à construire le jeu : sans nom ni réponse, et jamais un total qui porte sur moins de dix gestes.
- Les totaux tirés des réponses (voir « Pourquoi ») ne seront calculés qu'au-dessus de 30 joueurs. Ils porteront sur tous les joueurs à la fois, jamais par cercle ni par personne, et ne seront jamais publiés. {prenom} pourra en montrer aux assistants d'IA qui l'aident à régler le jeu : des totaux seulement, sans nom ni réponse.
- Si tu refuses qu'on compte tes gestes (Moi › Réglages › Tes données › Compter mes gestes dans les totaux), ceux que tu feras ensuite n'entrent dans aucun total. Ce qui avait déjà été compté reste, sans ton nom.

**Combien de temps**
- Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite.
- Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n'es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d'après tes réponses.
- Si tu n'ouvres pas le jeu pendant 12 mois, ton compte est effacé, comme avec « Tout effacer ». Chaque ouverture remet le compteur à zéro.
- Si ton entrée s'arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours.
- La trace de chaque message de 18h envoyé est gardée 7 jours. Il n'en reste ensuite qu'un total du jour, sans nom.
- Après un effacement, ou quand tu quittes un cercle, les copies de secours de l'hébergeur gardent l'état d'avant pendant quatre semaines environ. Si l'une d'elles sert après une panne, ton effacement ou ton départ est refait.
- Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l'écrire lui-même, ni dans la base ni ailleurs. Il l'oublie au plus tard un quart d'heure après le dernier échange entre ton iPhone et le jeu.
- L'hébergeur, lui, garde un an le journal des demandes que ton appareil envoie au jeu, avec ton adresse internet (voir « Où, et chez qui »). Il garde aussi un an le journal du jeu, qui ne contient ni ton adresse internet ni rien de ce que tu réponds ou écris.
- Les totaux de gestes, qui ne portent aucun nom, sont gardés sans limite. La durée des totaux tirés des réponses sera écrite ici avant leur premier calcul.
- Si Elenchos s'arrête un jour, tout est effacé, et on te prévient dans le jeu au moins un mois avant.

**Tes droits**
- Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C'est immédiat dans le jeu, et c'est aussi la façon de retirer ton accord. Tes titres du dimanche et Le Sans-Faute restent dans l'historique du cercle, sous « un ancien membre », tant que quelqu'un y est encore. Le Pas de Côté, lui, est effacé. Les copies de secours suivent (voir « Combien de temps »).
- Si ton compte passe par Apple, « Tout effacer » retire aussi Elenchos de ton compte Apple, quand tu confirmes dans la fenêtre d'Apple. Elenchos reste en revanche dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu, si ton compte passe par Google, si tu fermes la fenêtre d'Apple, ou si ton compte est effacé après 12 mois sans ouverture.
- Tu peux l'en retirer toi-même : pour Apple, ouvre les Réglages de l'iPhone et cherche « Se connecter avec Apple » ; pour Google, myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.
- Pour voir ou emporter tes données : Moi › Réglages › Tes données › Emporter mes données. Tu reçois un fichier lisible, et personne d'autre n'ouvre la base pour ça.
- Pour changer ton pseudo : Moi › Réglages › Pseudo.
- Pour signaler un pseudo, un nom de cercle ou une erreur dans un texte : Moi › Réglages › Signaler un problème.
- Pour toute autre demande, par exemple qu'on limite un usage de tes données, ou qu'on en arrête un autre que le compte de tes gestes : écris à {contact}. Réponse sous un mois. Comme le jeu ne garde pas ton adresse, on pourra te demander de montrer que le compte est bien le tien.
- Si ça ne va pas, tu peux te plaindre à la CNIL, l'autorité française de protection des données (cnil.fr).

**Où, et chez qui**
- Le jeu et tes données sont chez un hébergeur français, Scalingo, sur des serveurs en France. Il ne traite ces données que pour Elenchos, sur nos instructions, selon un contrat qui l'y oblige (RGPD, article 28).
- À part, et pour son propre compte, Scalingo garde un an un journal de chaque demande que ton appareil envoie au jeu. Il dit que la loi l'y oblige. Pour chaque demande, il note l'heure, ton adresse internet, le type de ton appareil (par exemple un iPhone) et des numéros de version de ses logiciels.
- Scalingo note aussi le nom de chaque demande, par exemple « répondre » ou « tout effacer », et des détails techniques, comme le temps que le jeu met à la traiter. Ce journal montre donc qu'une adresse internet a répondu à 9h12, jamais ce qu'elle a répondu. Il ne contient ni tes réponses, ni tes devinettes, ni ton pseudo, ni le nom de tes cercles. Ni toi ni nous ne pouvons l'effacer, même avec « Tout effacer ».
- Elenchos s'installe depuis l'App Store. Comme pour toute application, Apple sait que tu l'as téléchargée. Il donne à {prenom} des chiffres d'ensemble, sans nom : le nombre de téléchargements et, pour les seules personnes qui ont accepté dans les réglages de leur iPhone de partager leurs données d'analyse avec les développeurs, l'utilisation et les plantages.
- Le message de 18h passe par Apple, sans tes réponses. L'annonce de ton arrivée, faite à la personne qui t'invite, cite ton pseudo, jamais ton score ; Apple peut la lire.
- Pour te connecter, une fenêtre d'Apple ou de Google s'ouvre : c'est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu'un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t'y connectes, jamais ce que tu réponds.
- Ces deux sociétés sont américaines. Ce passage hors d'Europe repose sur la décision de la Commission européenne du 10 juillet 2023, qui reconnaît le cadre de protection des données entre l'Union européenne et les États-Unis.
- Quand Apple vérifie une version du jeu, la personne de chez Apple joue dans un cercle inventé, avec des membres et des réponses inventés : elle ne voit jamais un vrai cercle.
- Aucune de tes réponses, ni rien qui porte ton nom, ne va à une IA. Ni vente, ni publicité.

**Âge** (D-076, point 1 ; vrai en droit français, d'où la France seulement : D-077, point 10)
- Il faut avoir 15 ans ou plus pour jouer. Dès 15 ans, tu peux donner ton accord sans tes parents.

**Les textes**
- Les textes, les votes et les noms des députés viennent des données publiques de l'Assemblée nationale. Elenchos n'est pas lié à l'Assemblée nationale.
- Les résumés et les raisons sont rédigés avec une IA, d'après le texte et les débats. Les raisons reprennent des arguments prononcés pendant les débats.
- Une erreur ? Un député cité veut répondre ? Écris à {contact} : chaque erreur confirmée est corrigée, et la correction est datée.

**Mentions légales** (voir partie 3)
- Éditeur et responsable de la publication : {responsable}, à titre personnel et non professionnel. Contact : {contact}.
- Hébergeur : Scalingo SAS, 13 rue Jacques Peirotes, 67000 Strasbourg, France (RCS Strasbourg 808 665 483).

**Quand la connexion par e-mail s'allume**, deux lignes s'ajoutent, une seule fois.
- Dans « Où, et chez qui » : « Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d'envoi d'e-mails, le temps d'envoyer le code. Le code vaut 15 minutes. Scaleway garde une trace de l'envoi pendant {durée}. » La durée est à vérifier chez Scaleway avant d'allumer la voie (`donnees.md`, carte des données).
- Dans « Combien de temps » : « Une demande de code est gardée 24 heures, pour limiter les essais. »

**Dans un navigateur (la porte web, D-094)**, et seulement là, deux lignes changent et deux s'ajoutent (`docs/etape-6/rapports/android-juridique.md`, « Ce qui bloque », point 1 ; mots dans `WEB.n6`, `jeu/web/textes-web.js`). Dans l'application iPhone, et à `/confidentialite`, le texte ci-dessus ne change pas. La carte d'accord ne change pas.
- « ton iPhone » devient « ton téléphone », dans les deux lignes qui le disent : « l'adresse technique où ton téléphone reçoit le message de 18h » (« Ce qui est gardé ») et « le dernier échange entre ton téléphone et le jeu » (« Combien de temps »).
- Dans « Ce qui est gardé », après la ligne de l'adresse technique : « Ton navigateur garde un jeton de connexion : un code qui te reconnaît, pour que tu n'aies pas à te reconnecter. "Me déconnecter" et "Tout effacer" l'effacent. Il garde aussi deux marques : l'une pour ne te proposer l'icône qu'une fois, l'autre pour savoir si le message de 18h peut arriver ici. Pendant une connexion avec Google, il garde dix minutes au plus de quoi la finir. »
- Dans « Où, et chez qui », après la ligne du message par Apple : « Dans un navigateur, le message de 18h passe par Google, qui achemine les messages de Chrome. Ce qui t'arrive ainsi est chiffré : Google ne peut pas le lire. Il voit seulement qu'un message d'Elenchos arrive, et quand. »
- Ces deux lignes sont de Juridique, mot pour mot, le 23 décembre 2026 (`docs/etape-6/rapports/porte-web-juridique-pere.md`). Elles remplacent une première rédaction : la ligne du jeton était genrée (D-011) et ne disait pas tout ce que garde le navigateur ; celle du message reprenait l'objet d'une ligne, pas une phrase prête.

**Les deux marques de N6.**
- `n6.indisponible` : « Cette page n'est pas encore prête. Réessaie dans un moment. » (déjà posé par UX).
- `n6.miseEnFormeUX` : marque levée le 21 décembre 2026 (« Faite le 21 décembre 2026, relue par Cohérence et le Vérificateur. »). La clé reste : le serveur exige un texte (`jeu/src/serveur/pages.ts`).

### 2.2 Ce qui change par rapport au texte de test, et pourquoi

| Point | Texte de test | Version publique | Raison |
|---|---|---|---|
| Durée | « au plus jusqu'à la fin du test » | tant que le compte existe ; 12 mois sans ouverture ; 7 jours ; 4 semaines ; un an chez l'hébergeur | D-075 (point 1) : plus de fin de test. D-045 (point 1) : 12 mois. RGPD, art. 5.1.e : chaque donnée a une durée. |
| E-mail avant effacement | non promis | non promis | Impossible pour tous les comptes : l'adresse n'est jamais gardée (P-01, P-30). D-045 est donc modifié de fait (voir « Décisions touchées »). |
| Arrêt du jeu | prévenu une semaine avant la fin du test | prévenu dans le jeu au moins un mois avant | Coût : un mois d'hébergement de plus. C'est l'engagement qui rassure sur un jeu tenu par une personne seule. Il prend appui sur l'écran de fin, gardé (2.3, point 1). |
| Changement de responsable | — | annoncé avant ; accord redemandé | Prévoit le cas d'une structure exigée par Apple (D-042, D-043, D-075). Rend ferme le « probablement » de D-042, point 1. |
| Changement du texte | — | accord redemandé si l'usage des réponses change | Tenu par le code : une nouvelle carte crée une nouvelle version et redemande l'accord (P-34). Aucun mécanisme n'annonce dans le jeu les autres changements : on ne le promet donc pas. |
| Engagement « ni vente, ni exploitation, ni publicité » | « Ni vente, ni publicité. » | liste fermée des usages, et « rien d'autre » | D-042, point 2 : liste fermée dans la politique de confidentialité. C'est ce qui rend l'engagement opposable. |
| Totaux tirés des réponses | absents (non calculés pendant le test) | annoncés au futur, « pas encore calculés » ; peuvent être montrés aux assistants d'IA, en totaux | D-052 (points 2 et 3) : à dire dès le premier joueur pour qui ils seront calculés. D-075 les garde éteints tant que les joueurs sont peu nombreux. |
| Portrait, tempéraments, Pas de Côté | au présent | au présent : le portrait, calculé dès l'entrée, vu dans Moi et par le cercle ; les tempéraments et le Pas de Côté, vus par le cercle | Depuis le jeu entier (D-110 point 1), tout est dans la première version (2.1, réaligné le 26 décembre 2026). Avant, le portrait du joueur était au présent et le reste au futur (D-075) : un joueur ne doit pas lire une promesse qu'il ne voit pas à l'écran. |
| Profilage | absent | une ligne : aucune décision prise à partir du portrait | RGPD, art. 13 et 22 : le portrait est un profilage, sans effet juridique. Le dire coûte une ligne. |
| TestFlight | canal unique, compteurs par testeur | l'App Store, chiffres d'ensemble ; TestFlight hors de l'application, par sa description de test | D-075 : TestFlight n'est plus l'unique canal. |
| iPad | refusé | joue en mode iPhone ; seul le Mac est compté | Changement du code du 21 décembre (`jeu/public/ecran.js`, `app.js`). |
| Prestataires | « chez un hébergeur français » | ajout : contrat de sous-traitance (art. 28) | Règle 5.1.1 (i) d'Apple (vérifié) : la politique doit confirmer que les tiers qui reçoivent des données les protègent autant qu'elle. |
| Boîte de contact | — | un an au plus, hors de la base | RGPD, art. 5.1.e. Durée proposée par Juridique, sans décision antérieure. |
| Députés | « Une erreur ? » | droit de réponse, erreur confirmée corrigée et datée ; « pas lié à l'Assemblée » | Les députés sont des personnes concernées, nommées en pleine campagne (partie 6). D-044, point 1 : erratum daté. |
| Mentions légales | absentes | une section | Partie 3. |

### 2.3 Ce que le code doit faire pour que ces textes restent vrais

Rien de ceci n'est fait ici. C'est à confier à Back-end et Front-end, par ordre d'urgence.

1. **Avant l'envoi à Apple : pas de fin de test, mais un écran d'arrêt gardé.**
   - Dans le travail en cours (non commité), `FIN_DU_TEST` devient facultatif : absent, aucune session n'est coupée (`jeu/src/serveur/config.ts`, `sessions.ts`). Il reste à valider ce changement, puis à **ne pas poser** ce réglage chez l'hébergeur.
   - **Garder l'écran de fin** (`REGLAGES.finDuTest`, déjà réécrit par UX : « Elenchos s'arrête le {date} »). C'est le seul mécanisme qui tient la promesse « prévenu un mois avant un arrêt ». Il faut changer quand il s'affiche : dès le mois qui précède la date, au lieu de la dernière semaine. Juridique avait d'abord recommandé de le retirer ; c'est corrigé.
2. **Dans le premier mois : ranger le journal des effacements.** Il garde les identifiants tirés au hasard des comptes effacés, pendant la plus longue rotation des sauvegardes plus 5 jours (P-32). Le ménage ne le fait pas encore (`jeu/src/base/menage.ts`, en tête : « sans objet pendant le test »). Sans cela, ces identifiants restent sans limite.
3. **Avant décembre 2027 au plus tard : l'effacement après 12 mois sans ouverture** (D-045, point 1 ; règle 5).
   - La règle est écrite (`jeu/src/regles/heure.ts`), mais rien ne la déclenche : la base ne garde aucune date de dernière ouverture, et le ménage ne l'applique pas.
   - Il suffit d'une date de dernière ouverture, au jour près, sans heure : c'est la minimisation, dans l'esprit de D-066, point 4.
   - Le premier compte à atteindre 12 mois le ferait vers le 22 décembre 2027 : la promesse est tenable si ce code arrive dans l'année. Le faire dans le premier mois est plus sûr.
   - La ligne des Réglages est prête (`REGLAGES.dureeInactivite`).
4. **Les réglages chez l'hébergeur** : RESPONSABLE, RESPONSABLE_PRENOM et RESPONSABLE_CONTACT, ce dernier avec votre adresse personnelle (D-076, point 4). Sans eux, la carte n'est pas servie et `/confidentialite` répond « indisponible ».
5. **Un lien « Signaler un problème » dans les Réglages** (Front-end, mots d'UX). C'est la parade la moins chère à la règle 1.2 d'Apple sur le contenu écrit par les joueurs.
   - Le lien ouvre un e-mail vers `{contact}`, avec un objet déjà écrit (« Elenchos : signalement ») et rien d'autre de rempli : ni pseudo, ni réponse, ni identifiant.
   - S'il n'y a pas d'application d'e-mail sur l'iPhone, l'écran montre l'adresse, à copier.
   - Une ligne d'aide d'UX, par exemple : « Un pseudo, un nom de cercle, une erreur dans un texte : écris-nous. »
6. **Les mentions légales** : la section de N6 suffit dans l'application. Sur la page web `/`, le lien « Qui, durée, droits » peut devenir « Qui, durée, droits · Mentions légales ».

### 2.4 Les autres mots qui disent encore « test »

Les mots à l'écran qui parlent de test ou de TestFlight sont une cause de refus possible (règle 2.2 d'Apple, de mémoire).
- Le Vérificateur comptait 26 marques `A_ECRIRE` sur le dernier commit. Il n'en reste plus aucune dans `jeu/public/` : `n6.miseEnFormeUX` est levée (sortie-corrections-finales-code.md, tâche 8).
- La fabrication pour Apple refuse de partir tant qu'il en reste une.

La ligne TestFlight n'est jamais posée dans l'application : le relecteur de l'App Store joue dans le même bac à sable que TestFlight (TN2413) et la verrait. Les testeurs reçoivent la même information par TestFlight : sa description de test et « What to Test » (avis de Juridique du 22 décembre 2026).

**Déjà repris par UX dans le travail en cours**, à vérifier au commit :
- `commun.js`, `miseAJour` : « …mets à jour Elenchos depuis l'App Store… » ;
- `accueil.js` : l'accueil public avec « Créer mon cercle », et l'écran provisoire « Bientôt ici » ;
- `pages.js` : la page publique et les gestes d'installation depuis l'App Store ;
- `compte.js`, `effacer.apres`, et `reglages.js`, `effacer.enDernier` : « Tu peux aussi supprimer l'application de ton iPhone. » ;
- `entree.js` : les mots de la carte (1.1) et `createurDejaInscrit` ;
- `reglages.js` : `duree`, `dureeInactivite` et `finDuTest`, réécrits sans « test ».

**Reste à faire** :

| Fichier | Mot actuel | À faire |
|---|---|---|
| `jeu/src/serveur/accord.ts` | le troisième paragraphe de test | partie 1 |
| `jeu/src/base/carte.ts`, lignes 36, 71, 79 et 185 | « au plus jusqu'à la fin du test », « le test se termine » | les durées de 2.1 |
| Tests : `tests/navigateur/reglages.test.ts` (103, 272), `tests/navigateur/compte.test.ts` (245), `tests/socle/pages-sans-base.test.ts` (157), `tests/socle/serveur-http.test.ts` (171 à 181), `tests/socle/preparation-sans-base.test.ts` (80), `tests/socle/reglages.test.ts` (114) | les anciens mots et la fin du test | à aligner sur les nouveaux mots |
| Documents : `docs/etape-6/donnees.md` (en-tête, partie 4) ; `jeu/CONTRAT.md` (lignes 107, 418, 465, 771) | « au plus jusqu'à la fin du test » | à mettre à jour par l'orchestrateur, avec une entrée du journal |

---

## 3. Les mentions légales

**Le texte.** La loi pour la confiance dans l'économie numérique (LCEN) oblige qui publie un service en ligne à dire qui il est. Une application dont les textes sont lus par le public en est un.
- Les articles ont été renumérotés par la loi SREN du 21 mai 2024. Selon les résumés de recherche, l'ancien article 6, III est devenu l'article 1-1. Le numéro exact n'a pas pu être vérifié sur Légifrance.
- Le fond n'a pas changé, d'après les mêmes résumés.

| Ce que la loi demande | Éditeur professionnel | Éditeur non professionnel (votre cas : D-076, point 3) | Ce que je recommande |
|---|---|---|---|
| Nom et prénom | obligatoire | peut rester anonyme, à condition que l'hébergeur ait son identité (c'est le cas : votre compte Scalingo est à votre nom) | **publier** : votre nom est déjà public par ailleurs (voir sous le tableau) |
| Adresse du domicile | obligatoire | non obligatoire | **ne pas publier** |
| Téléphone | obligatoire | non obligatoire | **ne pas publier** |
| Adresse e-mail | obligatoire | non obligatoire au titre de la LCEN, mais obligatoire au titre du RGPD (art. 13.1.a : les coordonnées du responsable) | **publier** `{contact}` (D-076, point 4) |
| Responsable de la publication | obligatoire (loi du 29 juillet 1982, art. 93-2, de mémoire) | couvert par l'anonymat permis | **publier** : c'est vous, et cela situe le droit de réponse |
| Hébergeur : nom, adresse, téléphone | obligatoire | seul élément obligatoire pour qui reste anonyme | **publier** le nom et l'adresse. Le téléphone de Scalingo ne figure pas sur sa page légale (recherche) : à recopier de scalingo.com s'il existe. |
| Numéro RCS, TVA | si inscrit | sans objet | sans objet |

**Pourquoi l'anonymat ne vous sert à rien ici.** Trois endroits montrent déjà votre nom :
- l'App Store affiche le nom légal d'un développeur individuel comme vendeur (de mémoire) ;
- le RGPD impose l'identité du responsable dans la politique de confidentialité ;
- vous avez choisi d'être nommé sur la carte (D-061, point 1).

Publier votre nom comme éditeur ne coûte donc rien de plus. Votre adresse et votre téléphone, eux, peuvent rester privés.

**« Non professionnel » : les conditions.** Vous les avez confirmées (D-076, point 3). Elles tiennent si :
- vous publiez Elenchos hors de votre métier ;
- le jeu ne rapporte rien : ni publicité, ni achat, ni abonnement ;
- vous n'agissez pas pour le compte d'une entreprise.

La contribution libre prévue « à l'ouverture » (D-042, point 3) n'est pas dans la première version. Le jour où elle arrive, il faudra revoir ce point.

**La sanction**, si les mentions manquent : jusqu'à un an d'emprisonnement et 75 000 € d'amende pour une personne physique, dans l'ancienne rédaction (de mémoire, peut-être modifiée en 2024). Le risque est nul si la section est posée.

**À ajouter, pour la réutilisation des données de l'Assemblée** : la mention de la source (« données publiques de l'Assemblée nationale »), déjà dans « Les textes ».
- La licence de ces données est, de mémoire, la Licence Ouverte. Elle demande de citer la source, et la date de mise à jour si on l'a.
- Contenu la vérifiera sur data.assemblee-nationale.fr.

---

## 4. Les réponses aux questionnaires d'App Store Connect

### 4.1 « App Privacy » (la fiche de confidentialité)

**Cette partie est la référence pour la fiche.** Le manifeste de confidentialité de l'application (`jeu/ios/App/App/PrivacyInfo.xcprivacy`) et la fiche technique s'y alignent. Front-end aligne le manifeste sur « Product Interaction » (arbitrage de l'orchestrateur).

Les définitions ont été lues ce jour sur la page d'Apple (vérifié). Trois règles d'Apple décident de presque toutes les réponses :
- « collecter », c'est envoyer une donnée hors du téléphone et la garder au-delà du temps de la requête ;
- une donnée personnelle au sens du RGPD compte comme « liée à la personne », même sous un identifiant tiré au hasard ou une empreinte. C'est notre cas partout ;
- une adresse e-mail en empreinte reste une « Email Address ».

**Première question** : « Do you or your third-party partners collect data from this app? » → **Yes**.

| Type de donnée chez Apple | Ce que c'est chez nous | Collectée ? | Liée à la personne | Suivi (« tracking ») | Usages à cocher |
|---|---|---|---|---|---|
| **Sensitive Info** | position et raison de chaque réponse (opinions politiques) | **Oui** | **Oui** | Non | **App Functionality**. Ajouter **Analytics** le jour où la part de « aucune » ou les trois comptes de mi-bêta sont allumés. |
| **User Content › Gameplay Content** | devinettes, points, titres, nom du cercle, défi d'entrée | **Oui** | **Oui** | Non | **App Functionality** |
| **Identifiers › User ID** | pseudo, identifiant tiré au hasard, empreinte de l'identifiant Apple ou Google | **Oui** | **Oui** | Non | **App Functionality** |
| **Identifiers › Device ID** | jeton d'appareil d'Apple pour le message de 18h | **Oui** (choix prudent : Apple ne dit pas si un jeton de notification compte) | **Oui** | Non | **App Functionality** |
| **Usage Data › Product Interaction** | « déjà vu », écran Répondre ouvert, manche validée, verrou des joueurs distincts, message reçu, durée de l'écran de la raison | **Oui** | **Oui** (plusieurs lignes sont rangées sous le joueur) | Non | **App Functionality** et **Analytics**. Le « déjà vu » et le verrou servent au jeu ; les totaux servent à la mesure. |
| **Contact Info › Email Address** | empreinte de l'adresse (voie e-mail) | **Non dans la première version** : la voie e-mail est éteinte, et Apple comme Google ne donnent que l'identifiant (P-03) | — | — | Le jour où la voie e-mail s'allume : Oui, liée, App Functionality. **La fiche et le manifeste doivent être mis à jour avant.** |
| **Diagnostics** | rien : aucun outil de plantage dans l'application, aucune route d'erreur vers le serveur | **Non** | — | — | Apple dit qu'on n'a pas à déclarer ce qu'il collecte lui-même (vérifié), donc pas les rapports de plantage qu'il recueille. |
| Contact Info (nom, téléphone, adresse), Health, Financial, Location, Contacts, Photos, Audio, Browsing, Search, Purchases, Other Data | — | **Non** | — | — | — |

- **« Data Used to Track You »** : aucune. Aucune donnée n'est liée à des données de tiers pour la publicité, ni donnée à un courtier en données (définition vérifiée). Aucune demande de suivi (ATT) n'est nécessaire.
- **L'adresse internet** n'est pas déclarée. Notre programme ne la garde pas (P-07, P-08), et Apple dit qu'une adresse internet envoyée sans être gardée n'a pas à l'être (vérifié). Scalingo garde sa propre trace un an, pour ses obligations ; « Qui, durée, droits » le dit. Si Apple pose la question, c'est la réponse à donner.
- **Privacy Policy URL** : `https://{adresse publique}/confidentialite`. Aujourd'hui, c'est l'adresse de Scalingo. Elle se change dans App Store Connect quand le domaine arrive, sans nouvelle version (de mémoire).

**Ce que la fiche affichera**, en clair : « Données liées à vous : Informations sensibles, Contenu utilisateur, Identifiants, Données d'utilisation. Données utilisées pour vous suivre : aucune. » C'est exact, et c'est le prix honnête d'un jeu sur les opinions. La carte et la promesse « jamais vendues » font le contrepoids.

### 4.2 Le classement par âge

Le questionnaire actuel et les âges qu'il produit (4+, 9+, 13+, 16+, 18+) ont été lus sur la page d'Apple (vérifié). Elle ne donne ni les mots exacts des questions, ni la liste exacte des réponses possibles. Je suppose « None / Infrequent / Frequent » et « Yes / No ».

| Rubrique | Question | Réponse | Pourquoi |
|---|---|---|---|
| In-App Controls | Parental Controls | No | — |
| | Age Assurance | No | « J'ai 15 ans ou plus » est une déclaration, pas une vérification de l'âge. |
| Capabilities | Unrestricted Web Access | No | Le seul lien sort vers le site de l'Assemblée, dans Safari. |
| | User-Generated Content | **Yes** | Le pseudo et le nom du cercle, écrits par les joueurs, sont vus par d'autres. Réponse honnête (voir aussi la règle 1.2, partie 5). |
| | Social Media | No | Pas de fil, pas de profil public, rien hors des cercles. |
| | Messaging and Chat | No | — |
| | Shared Location | No | — |
| | Advertising | No | — |
| Mature Themes | Profanity or Crude Humor | None | — |
| | Horror/Fear Themes | None | — |
| | Alcohol, Tobacco, or Drug Use or References | **Infrequent** | De vrais textes de loi peuvent traiter du tabac, de l'alcool ou des drogues. Réponse prudente. |
| | Dating and Relationships | None | — |
| Medical or Wellness | Medical or Treatment Information | **Infrequent** | Des textes sur un traitement, un médicament, un vaccin ou la fin de vie sont plausibles. |
| | Health or Wellness Topics | Infrequent | Des textes sur l'alimentation, le sport ou la prévention sont plausibles. Réponse prudente. |
| Sexuality or Nudity | toutes | None | — |
| Violence | toutes | None | Un résumé de loi pénale ne montre pas de violence. |
| Chance-Based Activities | Gambling, Simulated Gambling, Contests, Loot Boxes | None / No | Les titres du dimanche ne sont pas un concours à lot. |

- **Âge calculé : 13+**, à cause des deux réponses « Infrequent » en gras (définitions d'Apple, vérifié).
- **Ensuite, forcer un âge plus élevé, par prudence.** Apple écrit, mot pour mot : « If your app has a EULA with minimum age requirements that exceed the rating that Apple calculated, you must override to a rating that adheres to the requirements » (vérifié). La phrase vise un contrat de licence propre (EULA), que nous n'avons pas. Notre âge minimum, posé sur la carte d'accord, en tient lieu. C'est une lecture prudente, pas une obligation établie, mais une note sous l'âge du jeu serait incohérente.
- Dans « Age Categories and Override », choisir **« Override to Higher Age Rating »**, puis **16+** (D-076, point 1) : c'est le premier âge d'Apple qui ne descend pas sous 15 ans.
- **« Made for Kids »** : non.

L'âge est tranché : 15 ans et plus (D-076, point 1 ; l'équipe recommandait 18 ans). Le risque qui fondait cette recommandation reste à traiter : un adolescent dans un cercle familial livre à ses parents un profil de ses opinions politiques. C'est le point 4 de l'analyse d'impact (`donnees.md`, partie 6), dont la parade n'a jamais été conçue.

### 4.3 Le statut de « commerçant » dans l'Union européenne (DSA)

Ce qu'Apple écrit (vérifié) :
- un « trader » est une personne qui agit pour les besoins de son commerce, de son entreprise, de son artisanat ou de sa profession ;
- les indices sont les revenus de l'application (achats, application payante ou avec publicité), une inscription à la TVA, un lien avec son métier ;
- un amateur peut ne pas en être un ;
- c'est au développeur de juger, et chaque développeur doit déclarer un statut.

**Décidé : « This is not a trader account »** (D-076, point 3). Les conséquences, d'après la page d'Apple :
- aucune coordonnée à donner ;
- les joueurs de l'Union sont informés que le droit de la consommation propre aux commerçants ne s'applique pas entre vous et eux. C'est sans effet pour un jeu gratuit ;
- l'application reste distribuée dans l'Union. La page d'Apple ne le dit pas mot pour mot ; c'est ma lecture, de mémoire.

**Si vous vous déclariez commerçant**, Apple publierait sur la page du jeu une adresse, un téléphone et un e-mail, qu'il vérifie. Pour un particulier, c'est son domicile, ou une boîte postale avec un justificatif.

**À revoir** si une contribution libre, une publicité ou un achat apparaissent (D-042, point 3).

### 4.4 Le chiffrement

- Le fichier `jeu/ios/App/App/Info.plist` porte déjà `ITSAppUsesNonExemptEncryption = false`. App Store Connect ne posera donc pas la question à chaque version.
- **Si elle est posée**, la réponse est que l'application n'utilise que le chiffrement fourni par le système d'Apple (connexion HTTPS, trousseau). Choisir « None of the algorithms mentioned above » : ni algorithme propre, ni algorithme standard embarqué hors du système (mots exacts de mémoire).
- Le chiffrement des réponses se fait sur le serveur (P-02), pas dans l'application. Il n'entre pas dans cette déclaration.
- Aucune déclaration française n'est alors demandée (de mémoire).

### 4.5 Le reste de la fiche

- **« Content Rights »** : « Does your app contain, show, or access third-party content? » → **Yes**, puis « I have the necessary rights ». Les textes et les votes sont des données publiques de l'Assemblée, réutilisables avec la source citée (licence de mémoire, partie 3).
- **Disponibilité** : décocher la disponibilité sur Mac et sur Apple Vision Pro, où le jeu montre un écran de refus. L'emplacement du réglage est donné de mémoire : la page des prix et de la disponibilité.
- **Support URL** : Apple la demande (règle 2.3, de mémoire). La page `/confidentialite` convient, puisqu'elle donne le contact.
- **Page de l'App Store** : aucun logo de l'Assemblée. Ajouter à la description « Elenchos n'est pas lié à l'Assemblée nationale. » Aucun nom de député ni de candidat sur les captures (partie 6).

---

## 5. Les notes au relecteur d'Apple

À coller dans « App Review Information › Notes ». Le lien vient de `node outils/lien-relecture.ts`, lancé chez l'hébergeur (rapport 2-10). Les coordonnées demandées à côté (nom, téléphone, e-mail) ne sont vues que par Apple.

Arbitrage de l'orchestrateur : on ne cite pas la règle 5.1.1 (ix). Les faits restent, sous le titre « Privacy and data ».

*Récrit le 25 décembre 2026, tard le soir, pour le jeu complet, par délégation (D-143) : avis de Juridique (`rapports/essai-suppression-et-notes-juridique.md`, partie 2) et rapport de Cohérence (`rapports/essai-suppression-et-notes-coherence.md`), qui prime là où il corrige l'avis. Cette partie est la référence. Ses copies, alignées mot pour mot (D-117 point 4 d) : `mots-jeu-entier.md` 11.2 ; `pas-a-pas-app-store.md` 4.5 i, version A ; `sortie/etape3-relecture-apple.md`, texte C, version A. À relire par le Vérificateur.*

### 5.1 Version A : la réparation du relecteur qui quitte, en ligne (la cible)

**Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon.**

- **Sa condition** : la migration 0022 (`0022-relecteurs.sql`, `rapports/relecteur-quitte-construit.md`) est dans la version en ligne avant l'envoi. Sans elle, la dernière phrase de l'étape 7 est fausse pour un relecteur qui a quitté. Elle est relue, et part dans la version du dimanche 27.
- **Le contrôle** : le jour de l'envoi, Back-end constate que 0022 est dans la version d'où Scalingo installe (branche `mise-en-ligne`). Le message « tout est prêt pour l'envoi » (guide 1.9) dit A ou B.
- **La taille** : 3 917 octets (3 897 signes), lien posé sur 96 signes et adresse posée une fois, sur 28 ; 3 935 si chaque saut de ligne compte double (27 décembre : « or shared » retiré, Juridique, `etape-6/rapports/notes-relecteur-page-lundi-juridique.md`, C1 ; compte déduit, 10 octets de moins, à refaire par le script). La limite est de 4 000 octets (aide d'App Store Connect, « App Review information », lue le 25 décembre 2026). Marge : 83 octets, ou 65.

```text
What Elenchos is
Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a member's link. Each day, the app shows one real bill or amendment voted on by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (9:00 am Pacific Time in winter). Over the weeks, the answers also draw each player's portrait on tensions such as security and freedom, without any number. The app is in French and designed for iPhone; on iPad it runs in iPhone compatibility mode.

How to review
1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. If it opens Safari instead, touch and hold the link and choose "Open in Elenchos". Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.
2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each entry text ends with an immediate reveal, so the core loop can be reviewed at any time.
3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed. You then join "Cercle de démonstration": its four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
4. Guess the demo members' answers from the previous day and answer today's text. In "Le Cercle", tap a member's face to see their portrait next to yours.
5. Weekly titles and rare badges need at least a week of play, temperaments about eight weeks: a new demo circle most likely shows none yet.
6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom. To start again, delete the account (step 7) and reopen the link.
7. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. It erases the account, answers and guesses at once; it is not a deactivation. With Sign in with Apple, an Apple sheet first asks you to confirm; closing it still erases everything. An attached video shows steps 6 and 7, with a Google account. Review accounts and their demo circles are also erased automatically after 30 days.

Privacy and data
Political opinions are the substance of the game. They are collected only after an explicit consent card, shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Circle members also see each other's portrait and labels such as "often neutral". The app never links a player to a party or a candidate. Answers are never sold, never used for advertising, never sent to any AI service, and are stored encrypted in France. No ads, no in-app purchases, no tracking. Bill summaries are written with AI help from the official texts and debates; the app says so.

User-written content
Players write only a nickname and a circle name, visible only to members of the same private circle. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Signaler un problème ("Report a problem"), which opens an e-mail.

Contact: {contact}
```

### 5.2 Version B : la réparation pas en ligne (le repli)

**Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon.**

Deux phrases changent. Le reste est celui de A, mot pour mot. **3 934 octets** (3 914 signes) ; 3 952 si chaque saut de ligne compte double. Marge : 66 octets, ou 48.

- Étape 6, la dernière phrase devient :
  `Then please delete the account (step 7); to start again, reopen the link.`
- Étape 7, la dernière phrase devient :
  `Review accounts that stay in their demo circle are also erased automatically after 30 days.`

- **B remplace la consigne de `chemin-app-store.md` 3.3**, selon laquelle, sans la réparation, les notes « n'invitent plus à quitter, et ne promettent plus l'effacement dans ce cas ». B invite toujours à quitter en dernier, puis à effacer. Elle garde ainsi les deux phrases de D-117 point 4 d, qui supposent qu'on quitte.
- **Son coût** : un relecteur qui quitte sans effacer reste en base, sans fin prévue (RGPD, art. 5.1 e). L'effacement à 30 jours (D-065 point 3, P-19 a) n'est plus tenu pour lui. Il faudra le chercher à la main à la sortie, ce qui demande une décision. C'est à traiter avant le lancement, sans bloquer l'envoi.
- **Envoyer avec B se décide, et s'inscrit au journal.** Juridique et Back-end recommandent d'envoyer avec A.

### 5.3 Les cas à prévoir

- **La vidéo de 3.5 (« Quitter » puis « Tout effacer ») n'est pas jointe**, ou la page n'a pas de champ « Pièce jointe » : retirer « An attached video shows steps 6 and 7, with a Google account. », avec l'espace d'avant (62 octets). A fait alors 3 855 octets, B 3 872. Ce champ n'est pas dans l'aide d'Apple lue le 25 décembre : le guide (4.5 i) le donne de mémoire.
- **Le vrai lien dépasse 96 signes** : chaque signe de plus compte un octet. A tient jusqu'à un lien de 179 signes, B jusqu'à 162 ; 161 et 144 si chaque saut de ligne compte double.
- **La voie e-mail ou la raison écrite entre dans la version envoyée** : les notes sont à reprendre. Les deux phrases [e-mail] de `mots-jeu-entier.md` 11.2 pèsent bien plus que la marge. La raison écrite rendrait fausses « Players write only a nickname and a circle name » et « There are no posts, comments, messages ».

### 5.4 Remarques pour qui colle ce texte

- **Rien de faux.** Chaque phrase est tenue par le code ou par une décision :
  - lien de relecture, cercle de démonstration et effacement à 30 jours : D-065 (point 3), P-19 a, rapport 2-10 ; pour un relecteur qui a quitté, la migration 0022 (version A) ;
  - « after 30 days » et non « within » : le ménage passe une fois par jour, à partir de 4h ; l'effacement tombe donc entre 30 et 31 jours. La durée de D-065 point 3 ne change pas ;
  - ordre du parcours : défi, puis compte, puis entrée dans le cercle (`jeu/src/serveur/demonstration.ts`, en tête) ;
  - étapes 6 et 7 : les deux phrases de D-117 point 4 d, mot pour mot ; « cannot join a new one » vient de l'en-tête de `demonstration.ts` (`mots-jeu-entier.md` 11.2) ;
  - étape 5 : les règles 12 à 14 (Le Fidèle demande sept jours ; Le Sans-Faute une semaine ; les tempéraments 56 jours et 20 réponses) ;
  - « at once; it is not a deactivation » : l'écran « Tout effacer ? » dit « tout de suite ». Il ajoute les copies de secours, effacées en quatre semaines environ ; les notes ne promettent rien de plus ;
  - la fenêtre d'Apple : `jeu/public/ecrans/reglages.js` (`toutEffacer`) ; fermée, l'effacement part quand même. L'écran le dit : « Apple va te demander de confirmer […] Si tu fermes sa fenêtre, tout est quand même effacé. » ;
  - réponses chiffrées : P-02 ; aucune IA : D-043 ; « Tout effacer » : P-38.
- **La fenêtre d'Apple, sans le mot « revocation »** (D-143, J3). Le retrait chez Apple n'est jamais essayé avant l'envoi. La phrase reprend donc les mots de l'écran, où c'est le joueur qui confirme.
- **« voted on by »** : certains textes sont rejetés ; « voted by » se lirait « adopté ».
- **« a party or a candidate »** : c'est la ligne rouge du §9 (jamais de « parti le plus proche »). Les notes ne disent rien des questions de campagne, absentes de la version envoyée à Apple (D-142 point 3) : le mot « candidate » ne vient que de la ligne rouge. La phrase resterait vraie avec ces questions, puisqu'aucun écran ne regroupe les réponses d'un joueur par candidat. Elle reste.
- **« A player creates a circle from the home screen »** vaut parce que « Créer mon cercle » est branché (`accueil.js`, `POST /api/creer`). S'il cessait de l'être, écrire : « It is invitation-only: a player joins through a link received from a member. »
- **« (Google is also offered) »** ne se retire que si vous avez choisi, par QCM, de sortir avec Apple seul. Sans ce choix, l'envoi attend que Google soit réglé (D-075, point 1 ; `pas-a-pas-app-store.md`, 1.6).
- **« Signaler un problème »** ne reste que si le lien de 2.3 (point 5) est construit. Sinon, écrire : « Abuse can be reported to {contact}, shown in the app under Moi › Réglages › Qui, durée, droits. »
- **L'iPad** : la phrase de compatibilité suppose que le jeu a été essayé sur un vrai iPad avant l'envoi : connexion Apple, feuille de partage, mise en page (`pas-a-pas-app-store.md`, 3.6).
- **« Open in Elenchos »**, à l'étape 1, est un geste d'iOS cité de mémoire. Il est essayé pendant la vidéo (`pas-a-pas-app-store.md`, 3.3, geste 2) : s'il marche, la phrase reste ; sinon, l'équipe la retire ou la remplace.
- **Retiré du texte long, pour la place** (Juridique) : les longueurs du pseudo et du nom de cercle ; « to {contact} » après « Signaler un problème », l'adresse étant sur la dernière ligne ; la parenthèse sur ce qui calcule le portrait, que « Qui, durée, droits » garde ; « Players can erase everything at any time in the app », que l'étape 7 dit mieux ; « "Moi" shows your portrait, titles and answer history ».

---

## 6. La période électorale : ce qui change avec une publication ouverte à tous

*Le premier élément du garde-fou 4 est remplacé par D-076, point 2 (décidé) ; les autres restent à ratifier (D-074, point 5). Ce qui suit est une proposition, à ratifier avec eux. Base : l'avis du 20 décembre (`rapports/periode-electorale-juridique.md`), repris pour le public, en dix lignes.*

1. **Le droit applicable ne change pas de nature.** Ce n'est pas un sondage : aucun chiffre hors d'un cercle, jamais plusieurs cercles additionnés. Ce n'est pas de la propagande : des textes déjà votés, des arguments des deux côtés, aucun appel au vote. L'argument « jeu privé de 20 à 30 personnes » tombe, mais chaque cercle reste privé. L'avis du 20 décembre renvoyait deux points à l'avocat pour la version publique : le message de 18h et la révélation la veille et le jour du vote, et toute publicité payante. D-075 reporte cette relecture.
2. **Garde-fou 1** (pas de surcouche présidentielle, §11.7) : **étendu**, de « pendant le test » à « jusqu'au second tour ».
3. **Garde-fou 2** (aucun candidat officiel cité, de la publication de la liste, vers la mi-mars, au second tour) : inchangé. Il s'étend à la page de l'App Store et aux captures : aucun député, aucun candidat, aucun parti, aucune couleur de parti.
4. **Garde-fou 3** (textes éloignés des thèmes de campagne les deux week-ends de vote, samedi compris) : inchangé.
5. **Garde-fou 4** (discrétion) : son premier élément, aucune communication publique avant le 2 mai, contredit par la publication (D-075), est remplacé par le lancement discret jusqu'au 2 mai 2027 (D-076, point 2, décidé). Sa consigne aux testeurs est sans objet. La ligne de « Qui, durée, droits » sur les captures (« garde-la dans ton cercle ») en prend le relais.
6. **Nouveau, la communication** : jamais « sondage », « intention de vote » ni « présidentielle » sur la page du jeu ou dans les messages. Aucune publicité ciblée sur des centres d'intérêt politiques (règlement sur les services numériques, art. 26.3 ; règlement 2024/900 sur la publicité politique ; de mémoire).
7. **Nouveau, les erreurs** : une erreur de l'IA sur un député devenu candidat ou porte-parole pèse plus lourd. Correction datée au plus vite, en visant 24 heures, et droit de réponse honoré (délai proposé, sans décision antérieure ; D-044, point 1, ne fixe que l'erratum daté).
8. **Nouveau, l'analyse d'impact** : elle devient la parade principale (risque 2, partie 7), parce qu'une fuite en pleine campagne est le pire scénario.
9. **Dates** : premier tour le 11 avril 2027, second le 25 avril (annonce de l'Élysée du 23 décembre 2026, qui avance d'une semaine les 18 avril et 2 mai d'abord annoncés ; D-210). Elles restent un simple réglage.

---

## 7. Les trois risques juridiques qui restent, classés

1. **Une fuite des réponses.** Des opinions politiques de familles, en campagne, à votre nom : sanction de la CNIL et réparation due à chaque joueur (RGPD, art. 82). *Sans frais* :
   - double vérification sur Scalingo, GitHub et Apple ;
   - les clés gardées hors ligne (P-02) ;
   - la demi-page « si les données fuient » (CNIL sous 72 heures, art. 33) prête avant le premier joueur (D-066) ;
   - aucune sauvegarde manuelle ;
   - jamais de capture du vrai jeu envoyée aux agents.
2. **Une plainte ou un contrôle de la CNIL sur la conformité.** Le traitement est à risque élevé : opinions politiques, profilage, peut-être des mineurs. Il tourne sans analyse d'impact (art. 35) ni registre des traitements (art. 30), tous deux obligatoires ici (de mémoire, critères du G29). *Sans frais* :
   - écrire l'analyse d'impact avec l'outil gratuit de la CNIL (PIA). L'équipe la prépare depuis `donnees.md`, parties 4 et 6 ; vous la signez ;
   - tenir le registre : la carte des données en est la base ;
   - l'âge : 15 ans et plus, décidé (D-076, point 1) ; la parade de 18 ans n'est pas retenue ;
   - tenir chaque durée promise (partie 2.3).
3. **Diffamation ou droit de réponse.** Un résumé ou une raison rédigés avec une IA peuvent déformer la position d'un député nommé à 18h, peut-être candidat (loi de 1881 ; LCEN, droit de réponse ; D-044, point 1). *Sans frais* :
   - seulement des arguments réellement prononcés ;
   - le garde-fou 2 ;
   - le contact visible dans « Les textes » ;
   - un erratum daté au plus vite, en visant 24 heures, et le retrait du texte des portraits (règle 20, P-04 a).

Hors classement, parce qu'ils ne sont pas juridiques au sens strict :
- le refus d'Apple (voir « Limites ») ;
- le nom Elenchos, non vérifié (D-047), qui pourrait devoir changer.

---

## Décisions antérieures touchées

**Remplacées ou modifiées**
- **D-061, point 1 (texte de la carte)** : remplacé pour le public, comme D-075 le prévoit. Trois ajouts touchent la lettre du texte validé : le portrait reformulé (« dessinent » au présent, « que ton cercle verra » au futur), les totaux sans nom, et « ni confiées à une IA ».
- **D-061, point 2 (tout effacé à la fin du test)** : remplacé par des durées réelles, comme D-075 le prévoit.
- **D-057, point 5** : la phrase « version de test, tout peut être effacé à la fin » disparaît, comme D-075 le prévoit. « Aucun outil de mesure extérieur » reste vrai dans l'application. Les chiffres d'ensemble qu'Apple donne de l'App Store viennent d'Apple, pas d'un outil ajouté au jeu.
- **D-045, point 1 : modifié de fait par D-077, point 7 (à ratifier).** Les 12 mois tiennent ; l'e-mail 30 jours avant tombe, parce qu'aucune adresse n'est gardée (P-30). Un autre moyen de prévenir est à trouver avant décembre 2027. L'effacement à 12 mois est à construire avant la première échéance (vers le 22 décembre 2027).
- **D-027 et D-052, points 2 et 3 : arbitrage de l'équipe (D-077, point 5), à ratifier par vous, à revoir à la relecture d'avocat.** D-027 et D-052 (point 2) laissaient l'avocat dire s'il faut un accord séparé, ou un réglage « Ne pas compter mes réponses », pour les totaux tirés des réponses. Faute d'avocat (D-075), l'équipe retient provisoirement l'accord unique de la carte, sans réglage de refus. Ce choix s'applique à la part de « aucune » et aux trois comptes de mi-bêta. N6 dit aussi que ces totaux pourront être montrés aux assistants d'IA, en totaux seulement, comme D-052 (point 3) le permet par un rapport du porteur.
- **D-042, point 1** : le « probablement, à confirmer par l'avocat » devient un engagement ferme. Si le jeu passe à une association ou une société, les joueurs sont prévenus avant, et leur accord est redemandé. Consigné au journal : D-079, point 2, à ratifier.
- **D-074, point 5 (les quatre garde-fous, arbitrages de l'équipe à ratifier)** : le garde-fou 1 est étendu, le 2 est étendu à la page de l'App Store, le premier élément du 4 est remplacé par D-076, point 2 (décidé), et trois points sont ajoutés (partie 6).

**Appliquées ou reprises**
- **D-006 et D-061, point 1 (15 ans, et le bouton)** : tiennent (D-076, point 1).
- **D-042, point 2** : appliqué dans la politique de confidentialité (N6), en liste fermée. Ce document n'écrit pas de conditions d'utilisation, où D-042 voulait aussi cet engagement : c'est reporté avec la relecture d'avocat (D-075). La moitié de la décision reste à faire.
- **D-042, point 3** : la contribution libre n'est pas dans la première version ; elle reste à venir.
- **D-044, point 1** : l'erratum daté est repris. Le délai de 24 heures et le droit de réponse sont proposés, sans décision antérieure.
- **D-044, point 4** : la relecture d'avocat est reportée (D-075).
- **D-066** : le point 2 (totaux éteints) est maintenu. Les points 1 (Pas de Côté effacé au départ), 3 et 4 (gestes comptés, refus possible) sont repris.
- **D-065, point 3** : le lien de relecture et le cercle de démonstration sont repris dans les notes à Apple.
- **D-054, point 3** : l'iPad restait « proposé ». L'équipe l'a tranché le 21 décembre (l'iPad joue en mode iPhone ; D-077, point 2, à ratifier) : ce document en suit les conséquences.
- **D-035, D-057, point 3, et D-075** : la voie e-mail est éteinte. Ses lignes s'ajoutent au jour de son allumage.
- **D-055** : la trace d'un an chez l'hébergeur est dite.
- **D-043, point 3** : Apple s'ajoute, pour la distribution par l'App Store, comme intermédiaire hors d'Europe inévitable (comme pour TestFlight dans `testflight-juridique.md`).
- **D-061, point 3 (pas de phrase sur l'absence d'avocat dans le jeu)** : tenu.
- **`testflight-juridique.md`, 1.6** : les ajouts sur TestFlight dans N6 deviennent une ligne conditionnelle.

**Décidées ou arbitrées depuis ce document**
- **D-076** (décidé) : les quatre choix de « Pour vous » sont tranchés : 15 ans et plus, note 16+ ; lancement discret jusqu'au 2 mai 2027 ; « not a trader » ; adresse personnelle.
- **D-077** (arbitré par l'équipe, à ratifier) : ce document en applique les points 1 (« Créer mon cercle »), 2 (l'iPad), 5 (les totaux tirés des réponses), 6 (les notes à Apple), 7 (les trois engagements), 8 (le limiteur), 9 (l'esquisse du portrait : la carte et N6, « Pourquoi ») et 10 (la France seulement).

**Engagements nouveaux, sans décision antérieure** (à valider avec ce document) :
- le préavis d'un mois avant un arrêt ;
- l'accord redemandé si l'usage des réponses change ;
- la base ouverte seulement pour une panne ou une demande du joueur ;
- les totaux de gestes gardés sans limite (D-045 ne donnait que des durées proposées) ;
- la boîte de contact vidée après un an ;
- la correction en visant 24 heures (habitude proposée, pas écrite dans le texte public : D-079, point 2).

*La boîte de contact : le 26 décembre 2026, l'équipe garde la promesse et propose au porteur une autre habitude (Juridique). C'est une proposition, pas un choix fait à sa place : la boîte est son adresse personnelle (D-076 point 4), et un geste sur ses comptes reste le sien (D-102 point 3). L'habitude proposée remplacerait « une fois par an, effacer de la boîte de contact les messages de plus d'un an », qui pouvait garder un message près de deux ans, contre la promesse de « Qui, durée, droits » (2.1, « Ce qui est gardé », dernière ligne ; D-079 point 2, ratifié par D-083 point 1). La promesse ne change pas, ni le code. Le calcul : 8 mois, plus 3 mois au plus entre deux ménages, font 11 mois. Il reste un mois de marge, pour un ménage en retard ou une corbeille oubliée (beaucoup de messageries la vident seules après 30 jours, de mémoire). Ce qu'on écarte : reformuler la promesse, qui aurait changé une décision du porteur et un texte de la version 25, à deux jours de sa fabrication. Si le porteur refuse ce rythme, c'est la phrase publiée qu'il faut changer, dans le code et dans 2.1, avec une nouvelle version de l'application.*

---

## Limites et doutes

**Les risques de refus par Apple, classés** (d'après le Vérificateur, repris et complétés).
1. **Règle 5.1.1 (ix), données sensibles publiées par un particulier : probabilité élevée.** Parade : les notes ne citent pas la règle et gardent les faits. Si Apple refuse, la question de la structure vous revient (D-075).
2. **Règle 2.1, le relecteur n'arrive pas à entrer : moyenne à élevée.** Parades :
   - la vidéo du parcours du relecteur, jointe aux notes (fiche technique, partie 5, point 4 ; pas-à-pas App Store, partie 3). Le jour de la vidéo, avant 17h, vous répondez dans votre compte, puis vous vous déconnectez, sans rien effacer : le lien de relecture ne s'ouvre pas sur un téléphone où un compte est connecté. Lancez l'enregistrement de l'écran, touchez le lien de relecture depuis Notes, et jouez la carte et les trois textes. L'enregistrement s'arrête à l'écran du compte. Vous créez le compte de la vidéo avec Google, car sur cet iPhone Apple vous ramènerait dans votre vrai compte. Deviner et Répondre sont filmés ensuite, puis la révélation à partir de 18h30, puis « Quitter », et « Tout effacer » depuis « Nomme ton cercle », avec le compte de passage : quatre vidéos en tout. **Avant de filmer ces deux gestes, vous lisez trois lignes dans Réglages : « Pseudo » montre le pseudo de la vidéo, « Connexion » dit Google, et la ligne des cercles dit Cercle de démonstration, rien d'autre** (guide, 3.5). Puis la preuve, sans filmer : « J'ai déjà un compte » avec Google doit répondre qu'aucun compte Elenchos n'est lié. Puis vous revenez dans votre compte avec Apple. Votre cercle, vos réponses et votre père ne sont pas touchés. En contrepartie, « Tout effacer » n'est plus vérifié contre le vrai Apple avant l'envoi (règle 5.1.1 (v), risque 8) : le relecteur sera le premier à le faire. Avec un iPad sous la main, le même parcours s'y refait une fois, sans « Quitter », avec la même lecture des trois lignes avant « Tout effacer » (guide, 3.6) ;
   - la révélation immédiate des trois textes d'entrée, dite dans les notes ;
   - dire que le compte se crée avec Apple ;
   - si le lien s'ouvre dans Safari, le geste « Open in Elenchos », et sans le lien, « Créer mon cercle » (notes, étape 1).
3. **Règles 4.2 et 2.1, un inconnu qui télécharge ne peut rien faire : moyenne.** La vraie parade est « Créer mon cercle » sur l'accueil (en cours, d'après la revue du code). Sans lui, la description doit dire qu'on entre par invitation.
4. **Règle 2.2, des mots de test à l'écran : nulle si la partie 2.4 est faite.**
5. **Règle 1.2, contenu écrit par les joueurs : faible à moyenne.** Apple demande un filtre, un moyen de signaler, un moyen de bloquer et un contact publié. Parades : le paragraphe « User-written content » des notes, et le lien « Signaler un problème » (2.3, point 5). Ni filtre ni blocage n'existent : le risque reste, faible pour des cercles privés.
6. **Règle 2.4.1, l'iPad : faible.** Parades : essayer sur un iPad, et décocher le Mac et le Vision Pro.
7. **Le manifeste et la fiche se contredisent : faible**, une fois le manifeste aligné sur 4.1.
8. **Règles 5.1.1 (v) et 4.8, suppression du compte et connexion Apple : faible**, si la clé APPLE_ID_CLE_CONNEXION est posée chez l'hébergeur pour retirer Elenchos du compte Apple à l'effacement. Depuis le 23 décembre au soir, ce retrait n'est plus essayé face au vrai Apple avant l'envoi (risque 2) : estimation non vérifiée.
9. **Règle 2.3, la page de l'App Store : faible**, avec une Support URL (4.5).

**Non vérifié à la source**
- la numérotation de la LCEN après la loi SREN, et la sanction des mentions légales ;
- l'adresse et le numéro RCS de Scalingo (recherche), son téléphone (introuvable), et son contrat de sous-traitance (recherche : une annexe de ses conditions, acceptée en utilisant le service) ;
- « sur des serveurs en France » : cela dépend de la région choisie chez Scalingo (osc-fr1, Paris, d'après les documents du projet). À confirmer dans la console ;
- la Licence Ouverte des données de l'Assemblée ;
- les dates de la présidentielle ;
- les mots exacts de la réponse sur le chiffrement, des champs « Sign-in information » et des menus de disponibilité ;
- le partage des chiffres d'analyse avec les développeurs, sur la base d'un accord de la personne ;
- l'application de la phrase d'Apple sur l'EULA à notre âge minimum (lecture prudente, 4.2) ;
- le seuil « à grande échelle » qui rendrait obligatoire un délégué à la protection des données (art. 37). Petit aujourd'hui, il se rapprochera avec quelques milliers de joueurs ;
- la durée d'un an pour la boîte de contact (proposée, à confirmer dans l'analyse d'impact).

**Hypothèses** : vous publiez hors de votre métier (D-076, point 3), et aucun joueur n'est candidat, élu ou salarié d'une campagne.

**Le plus gros écart de conformité** : l'absence d'analyse d'impact et de registre. L'équipe peut les écrire sans frais depuis `donnees.md` (risque 2).

**À tester avec de vraies personnes**
- La nouvelle carte : la lisent-ils ? Comprennent-ils que le cercle verra leur portrait ?
- Le portrait dans Moi : un joueur qui voit son portrait comprend-il que son cercle ne le voit pas encore ? « Pour l'instant » l'inquiète-t-il ?
- « Qui, durée, droits » : est-elle ouverte ? Rassure-t-elle ou inquiète-t-elle ?
- Avec 15 ans : les adolescents dans un cercle familial.
- Les captures de la révélation qui sortent d'un cercle, malgré la ligne qui demande de les garder.

## Sources

Consultées le 21 décembre 2026 :
- Apple, [Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions) (vérifié)
- Apple, [Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating) (vérifié ; citation sur l'âge forcé)
- Apple, [Manage EU Digital Services Act trader requirements](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements) (vérifié)
- Apple, [App privacy details](https://developer.apple.com/app-store/app-privacy-details/) (vérifié)
- Apple, [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) : règles 1.2, 2.1, 4.8, 5.1.1 (i), (v), (ix), 5.1.2 (i) (vérifié). La page lue s'arrête à 5.2.5 ; les règles 2.2, 2.3, 2.4.1 et 4.2 sont citées de mémoire.
- Scalingo, [Legal notice](https://scalingo.com/legal-notice) et [Data Processing Agreement](https://scalingo.com/data-processing-agreement) (recherche)
- Loi SREN et LCEN : [Doctrine, loi n° 2024-449, article 6](https://www.doctrine.fr/l/texts/lois/JORFTEXT000049563368/articles/LEGIARTI000049565876) (recherche)

Relectures appliquées : Cohérence et Vérificateur, 21 décembre 2026 (fichiers de travail de la session).

Fichiers du projet lus :
- consignes et décisions : `.claude/agents/juridique.md`, `.claude/agents/ux.md`, `CLAUDE.md`, `docs/decisions.md` (en entier, jusqu'à D-077) ;
- documents de l'étape 6 : `docs/etape-6/cap-une-semaine.md`, `docs/etape-6/testflight-juridique.md`, `docs/etape-6/donnees.md`, `docs/etape-6/rapports/periode-electorale-juridique.md`, `docs/etape-6/couvrir-les-textes.md` (partie 7), `docs/etape-6/rapports/etape2-2-10-pages-demonstration.md`, `docs/etape-6/mots-etape2.md` (parties 16 à 20), `docs/onboarding.md` ;
- code du serveur : `jeu/src/serveur/accord.ts`, `config.ts`, `demonstration.ts`, `routes/cercles.ts` ;
- textes de l'application : `jeu/public/textes/` (entree, reglages, compte, accueil, pages, commun), avec le travail en cours non commité ;
- reste de l'application : `jeu/public/ecran.js`, `jeu/public/app.js`, `jeu/src/base/menage.ts`, `jeu/src/base/carte.ts`, `jeu/src/base/totaux.ts`, `jeu/CONTRAT.md` (2.15, 2.16, partie 6), `jeu/ios/App/App/Info.plist`, `jeu/ios/App/App/PrivacyInfo.xcprivacy`.
