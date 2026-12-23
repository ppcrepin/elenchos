<!-- Rapport de Back-end (la vidéo du relecteur sans effacer le compte du porteur), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# La vidéo du relecteur sans effacer le compte du porteur (Back-end)

Lecture du code seulement. Rien n'a été lancé ni modifié. Je n'ai pas ouvert `jeu/textes/a-ne-pas-ouvrir/`.

## 1. Réponses aux sept questions

### Q1. Après « Me déconnecter », le lien du relecteur s'ouvre-t-il comme pour un nouveau venu ? Que crée-t-il ?

**Oui.** Il s'ouvre exactement comme pour un nouveau venu.

- « Me déconnecter » supprime la session de l'iPhone côté serveur. L'application efface ensuite le jeton du trousseau. Sources : `routes/reglages.ts` 206-213, `sessions.ts` 83-86, `public/ecrans/reglages.js` 211-220, `public/client.js` 56-59.
- Sans session, `POST /api/lien` lit le lien sans aucun joueur (`entree.ts` 403-405).
  - L'état d'un lien de relecture vaut alors « ouvert », ou « échu » s'il a plus de 30 jours (migration 0009, 331-338).
  - Le refus des lignes 388-390 ne vise qu'une session de compte. Ici, `inscrit` vaut null.
  - L'écran affiche « Défi de Camille » (`entree.ts` 185-189).

**Ce qui est créé, à chaque étape :**
- **À l'ouverture : rien.** Ouvrir un lien n'écrit rien (`entree.ts` 13-14 ; test `demonstration.test.ts` 168).
- **À l'accord :** un joueur provisoire, son accord, un défi en cours qui pointe vers le lien de relecture, et une session de 7 jours (`entree.ts` 494-510).
- **À la première réponse :** un cercle neuf, marqué « démonstration », nommé « Cercle de démonstration ». Il contient :
  - quatre joueurs inventés (Camille, Sacha, Alex, Morgan), sans identité, sans session, sans abonnement ;
  - leurs arrivées, datées de l'ouverture du texte de la veille ;
  - leurs trois réponses d'entrée, leur réponse au texte de la veille et leur réponse au texte du jour s'il est ouvert ;
  - un lien d'invitation ordinaire de Camille, déjà lié au joueur provisoire.

  Sources : migration 0009, 140-190 ; `demonstration.ts` 165-201 ; `entree.ts` 624-638.
- **Aucun texte particulier.** Le cercle prend le trio d'entrée commun et les textes du calendrier (veille, jour), ceux de tout le monde (`demonstration.ts` 21-25 ; `routes/cercles.ts` 204-211).
- **Le lien de relecture n'est jamais lié à personne.** Il reste réutilisable (migration 0009, 53-54).

Certitude : élevée (code, et test `demonstration.test.ts` 280-290 pour le refus à un compte). Jamais essayé sur le serveur réel.

### Q2. Le compte de la vidéo peut-il être créé avec Google sur le même iPhone, sans toucher au compte Apple du porteur ? Le cercle est-il séparé ?

**Oui, sur les deux points, à deux conditions.**

**Condition 1 : le bouton Google doit exister.** Il n'apparaît que si la connexion Google (5.5 du premier pas-à-pas) est faite (`connexion.ts` 118-125 ; `ecrans/compte.js` 428).

**Condition 2 : le Gmail utilisé ne doit être lié à aucun compte Elenchos.** C'est ce qu'a prouvé la vérification de 5.5, si elle a été faite : « Aucun compte Elenchos n'est lié à ce compte Google » (`pas-a-pas-etape1.md` 411-417). Il faut aussi un Gmail personnel : un compte d'organisation est refusé (`connexion.ts` 455-457).

**Ce qui se passe avec Google :**
- Le serveur ne trouve aucun compte pour ce Gmail.
- Il fait du joueur provisoire un compte, avec une identité Google.
- Ce compte entre dans le cercle de son lien, c'est-à-dire le cercle de démonstration.

Sources : `connexion.ts` 323-351, 271-301, 244-252 ; `routes/compte.ts` 166-187 ; test `compte.test.ts` 281.

**Rien n'est écrit sur le compte du porteur.** Ni son identité Apple, ni ses sessions sur d'autres appareils, ni ses données. Le trousseau n'a qu'une place : le jeton de la vidéo y remplace celui du porteur, déjà effacé (`natif.js` 69-85).

**Le cercle est bien séparé :**
- C'est un cercle neuf. La base ne montre à un joueur que ses propres cercles.
- Aucune invitation ne peut partir d'un cercle de démonstration (`routes/cercles.ts` 378-379, 399-401).
- Le test vérifie les deux sens : rien du cercle familial ne va au relecteur, rien du cercle de démonstration ne va à la famille (`demonstration.test.ts` 323-334).

**Le risque réel : toucher « Continuer avec Apple » par erreur.** Ce bouton est en premier.
- Si la feuille d'Apple est annulée, rien ne se passe (`ecrans/compte.js` 233).
- Si elle est confirmée par Face ID, le serveur retrouve le compte du porteur et y fond le joueur provisoire (`connexion.ts` 304-310, 325). Ce n'est pas destructeur :
  - la fusion ne passe jamais le lien d'un cercle de démonstration (migration 0009, 363-381) ;
  - le cercle né pour rien est rangé (migration 0009, 269-304 ; test `demonstration.test.ts` 376-396) ;
  - les trois réponses d'entrée de la vidéo sont écartées, puisque le compte a déjà répondu à ce trio (`routes/compte.ts` 219-222, `ON CONFLICT DO NOTHING`). Cela suppose que le trio n'a pas changé depuis l'entrée du porteur, ce que je n'ai pas vérifié.
- Le porteur se retrouve alors sur son vrai compte. La prise est perdue, il faut recommencer.

Pseudo de la vidéo : n'importe lequel, sauf Camille, Sacha, Alex ou Morgan. Sinon le serveur répond « pseudo pris » (`routes/compte.ts` 284).

Certitude : élevée sur le code. Moyenne sur le geste humain.

### Q3. « Tout effacer » sur le compte Google laisse-t-il intact le compte Apple du porteur ? Que révoque-t-il, chez qui ?

**Oui, le compte Apple du porteur, son cercle et ses réponses restent intacts.**

- L'effacement ne vise que le joueur de la session (`routes/reglages.ts` 166-188 ; `base/effacement.ts` 39-58, 63-77).
- Le compte de la vidéo n'a jamais été membre du cercle familial.
- Les retraits de Deviner ne touchent que ses propres cercles (`routes/reglages.ts` 176-179).

**Rien n'est révoqué, ni chez Apple ni chez Google :**
- La feuille d'Apple ne s'ouvre que pour un compte Apple (`ecrans/reglages.js` 229-232).
- Le serveur ne révoque que si le compte est un compte Apple et qu'un code a été reçu (`routes/reglages.ts` 192).
- Aucun appel n'est fait à Google : la coupure se fait de notre côté seulement (D-061).
- L'écran de fin le dit : « Elenchos reste dans les connexions de ton compte Google… » (`textes/reglages.js` 121).

**Chez nous, partent :**
- le joueur de la vidéo et tout ce qui porte son identifiant : identité Google (le même Gmail redevient libre), sessions, abonnement, réponses, place, accord ;
- puis le cercle de démonstration et ses quatre inventés, par le rangement (migration 0009, 269-295 ; test `demonstration.test.ts` 351-365, qui vérifie aussi que « la famille n'a rien perdu »).

**Restent :**
- une ligne du journal des effacements (identifiant effacé et date, `effacement.ts` 52-56) ;
- le lien de relecture, toujours valable.

Certitude : élevée.

### Q4. Au retour par « J'ai déjà un compte » › Apple, le porteur retrouve-t-il tout ? Où va l'abonnement au message de 18h ?

**Oui, il retrouve tout.**

- Sans session, la connexion Apple retrouve le compte et ouvre une session neuve (`ecran.js` 130-132 ; `connexion.ts` 380-391, 323-325, 304-310).
- Le cercle, les réponses, le portrait et les titres sont rangés sous l'identifiant du joueur. La déconnexion n'a supprimé qu'une ligne de session.
- Le message coupé dans les Réglages est rangé par joueur (migration 0001, 421-423). Il n'est pas touché.

**L'abonnement suit la session, automatiquement :**
- Il est attaché à la session et part avec elle (migration 0001, 411-417, clé étrangère en cascade).
- À chaque ouverture d'une session de compte, l'application renvoie le jeton d'appareil d'elle-même si iOS a déjà donné son accord (`app.js` 122, 198-207, 227-243 ; `routes/message.ts` 31-34).

**Conséquence 1, pendant la vidéo :**
- Le compte de la vidéo est abonné dès sa création, sans aucun toucher.
- Le vrai compte du porteur n'a plus d'abonnement ce soir-là.
- Le message de 18h qui arrive sur l'iPhone est donc celui du compte de la vidéo. Le vrai compte ne reçoit rien ce soir-là.

**Conséquence 2, au retour :**
- L'abonnement revient au vrai compte, de lui-même, pour les soirs suivants.
- La ligne de la vidéo a disparu avec « Tout effacer ».
- Le planificateur n'envoie de toute façon qu'un message par jeton d'appareil (`planificateur.ts` 12-15).
- À vérifier : l'interrupteur « Recevoir le message de 18h » est allumé. S'il est éteint, un toucher le rallume (`ecrans/reglages.js` 155-168).

**À dire au porteur : la manche du jour se ferme à 18h et rien n'est rattrapable.** S'il ne joue pas sa journée (Deviner, Répondre) sur son vrai compte avant de se déconnecter, il la perd, et Le Fidèle avec.

Certitude : élevée sur le serveur. Moyenne sur le renvoi automatique de l'abonnement : il ne se fait que si iOS a déjà donné son accord, et le guide 5.5 (geste 14) le marque d'un ▲.

### Q5. Le compte de la vidéo aura-t-il une révélation le soir même ?

**Oui. Il n'est pas seul dans son cercle : il y a quatre membres inventés.**

- Ils ont répondu au texte de la veille et sont « arrivés » avant sa fermeture (`demonstration.ts` 144-149, 189-199).
- Dans la journée, la manche de Deviner a donc trois cartes, tirées de quatre réponses, et propose les quatre visages (test `demonstration.test.ts` 249-266).
- À 18h, la révélation montre :
  - les verdicts des cartes ;
  - l'avis du cercle (quatre réponses, au-dessus du seuil de trois) ;
  - le vote ;
  - les auteurs.

C'est ce que décrit déjà le guide en 3.4 : la variante ne change rien à ce que montre la vidéo à 18h.

Deux conditions, communes au guide actuel :
- ouvrir Deviner et poser les cartes avant 18h (sinon la révélation commence au vote, D-030) ;
- un texte doit avoir été servi la veille dans le calendrier (sinon rien n'est à révéler).

Savoir si cela suffit pour Apple n'est pas de mon ressort (UX, Juridique). La variante n'y change rien.

Certitude : élevée.

### Q6. Les réponses du compte de la vidéo peuvent-elles compter dans le cercle familial ?

**Non.**

- Cartes, visages, avis du cercle, titres et Le Fidèle se calculent cercle par cercle, sur ses membres. Le compte de la vidéo n'est membre que du cercle de démonstration.
- C'est une personne distincte du porteur : il n'y a aucun proche partagé, donc la règle R8 ne joue pas.
- Les totaux internes l'excluent : est traité comme un refus tout joueur inventé, tout membre d'un cercle de démonstration, et tout joueur provisoire passé par le lien de relecture (migration 0009, 238-261 ; test `demonstration.test.ts` 292-311).
- L'annonce d'arrivée va à Camille, qui n'a aucun abonnement.
- Le test de la ligne rouge couvre les deux sens (323-334).

Certitude : élevée.

### Q7. Peut-on garder le contrôle de « Tout effacer » face à Apple autrement ?

**Pas sur le même iPhone, sans toucher au compte du porteur.**
- « Se connecter avec Apple » prend le compte Apple ouvert dans les Réglages de l'iPhone, sans choix possible (de mémoire, non vérifié ici).
- Sur cet iPhone, toute connexion Apple retombe donc sur le compte Elenchos du porteur.
- Un second compte Apple sur l'iPhone obligerait à fermer sa session iCloud (photos, trousseau, Localiser, Apple Pay). Je le déconseille sur son téléphone de tous les jours.

**Options, la recommandée d'abord :**

1. **(Recommandée) Sur l'iPad (3.6), s'il est ouvert avec un autre compte Apple que celui de l'iPhone.**
   - On y crée un compte de démonstration avec Apple, puis on fait « Tout effacer ». C'est exactement le chemin du relecteur : l'échange du code, la vérification que c'est le même compte Apple, puis la révocation (`revocation.ts` 97-138 ; `routes/reglages.ts` 190-200).
   - La lecture se fait à l'écran : « Elenchos est aussi retiré de ton compte Apple. » (`textes/reglages.js` 119), et dans les Réglages de l'iPad.
   - Justification : le seul moyen de garder le contrôle entier avant l'envoi, sans rien toucher sur l'iPhone.
2. **Lire, chez Scalingo, la ligne du démarrage « reglages incomplets ».** Si elle ne nomme ni `APPLE_ID_CLE_CONNEXION` ni `APPLE_CLE_CONNEXION`, la clé est présente et lisible (`config.ts` 223-241).
   - Justification : rien à créer, mais cela ne prouve pas qu'Apple accepte l'échange.
3. **Après la relecture, lire au journal « revocation faite » ou « revocation echouee »** (`routes/reglages.ts` 198-199).
   - Justification : c'est un constat après coup, et seulement si le relecteur efface son compte.
   - Le porteur doit lire le journal lui-même. Le recopier à l'équipe toucherait D-048 et D-052, point 3.

Le risque si la révocation échoue chez le relecteur : il lirait « Elenchos reste dans les connexions de ton compte Apple ». Il pourrait le relever au titre de la règle 5.1.1 (v). C'est une estimation, pas un fait vérifié.

## 2. Verdict

**La variante tient, avec conditions :**
1. 5.5 est faite, et sa vérification a dit « aucun compte » pour le Gmail utilisé. Ce Gmail est personnel.
2. Le porteur joue sa journée sur son vrai compte avant de se déconnecter.
3. Il ne confirme jamais Apple sur le compte de la vidéo.
4. Avant chaque « Tout effacer », les Réglages montrent « Connexion : Google » et un seul cercle, « Cercle de démonstration ».
5. Sur l'iPad, la connexion Apple n'est permise que si l'iPad est ouvert avec un autre compte Apple que l'iPhone. **C'est le point dangereux.** Avec le même compte Apple, « Continuer avec Apple » reconnecterait le vrai compte sur l'iPad (`connexion.ts` 325), et le « Tout effacer » de 3.6 l'effacerait.

En plus, cette voie essaie pour la première fois en vrai la création d'un compte Google : c'est un gain.

## 3. Gestes à changer dans la partie 3 du guide

- **En-tête et 3 « Pourquoi », « Ce que ça coûte », encadré « Si vos proches jouent »** :
  - retirer « vous coûte votre premier cercle » et la consigne « tournez cette vidéo avant d'inviter le premier » ;
  - dire que le porteur reste déconnecté de son compte environ trois heures, dont 18h ;
  - retirer « Tout effacer y tourne pour la première fois contre Apple », sauf avec l'iPad de l'option 1.
- **Fin de 2.3** : « Ne touchez pas ce lien avant 3.3 » devient « avant de vous être déconnecté (3.2) ».
- **3.1, ajouts** :
  - (a) avant tout, jouer Deviner puis Répondre sur votre compte ;
  - (b) regarder Moi › Réglages : « Connexion : Apple » et le nom de votre cercle ;
  - (c) avoir sous la main le Gmail personnel de 5.5.
- **3.2 remplacé** : « Vous déconnecter » : Moi › Réglages › Me déconnecter, puis Me déconnecter. Le contrôle de la liste Apple part.
- **3.3** :
  - le compte se crée avec **Continuer avec Google**, avec un pseudo autre que Camille, Sacha, Alex ou Morgan ;
  - « Ne touchez pas Continuer avec Apple. Si sa fenêtre s'ouvre, Annuler. » Si elle a été confirmée : arrêter l'enregistrement, supprimer la vidéo, refaire 3.2, puis reprendre ;
  - la page de Google montre votre adresse Gmail, et sans doute une adresse au lieu d'« Elenchos » : c'est attendu, et Apple la verra ;
  - l'écran « Recevoir le message de 18h » peut ne pas venir, l'abonnement se fait seul ;
  - « Si le lien ne marche pas » : refaire 3.2, pas « Tout effacer ».
- **3.4** : inchangé. Ajouter : ce soir-là, le message de 18h est celui du compte de la vidéo ; votre compte n'en reçoit pas.
- **3.5** : avant de confirmer, vérifier « Connexion : Google » et un seul cercle, « Cercle de démonstration ». Sinon, s'arrêter et écrire à l'équipe. Pas de feuille d'Apple. Retirer Elenchos de Google sur myaccount.google.com est facultatif.
- **3.6** : après 3.5, avant 3.7. Regarder d'abord l'adresse en haut des Réglages de l'iPad :
  - même compte Apple que l'iPhone : Google seulement, jamais Apple ;
  - autre compte : Apple, puis « Tout effacer » avec la feuille d'Apple. Lire la ligne « Elenchos est aussi retiré de ton compte Apple », puis la liste des Réglages de l'iPad (option 1 de Q7).
  - Dans les deux cas : la même vérification du cercle avant « Tout effacer ».
- **3.7 remplacé** : « Revenir sur votre compte » : J'ai déjà un compte › Se connecter avec Apple. Pas Google : il dirait « aucun compte ». Pas « Créer mon cercle ». Vérifier votre cercle, « Connexion : Apple » et l'interrupteur du message de 18h allumé.
- **Sommaire** : « votre cercle refait » devient « le retour sur votre compte ».
- **À aligner ailleurs** :
  - `sortie/fiche-app-store-technique.md` 114-117 ;
  - `sortie/testflight-proches-gestes.md` 15 : « un autre compte Apple » n'est pas faisable sur le même iPhone ;
  - `chemin-app-store.md` 4.2, « Ce qu'on y perd » ;
  - la ligne recommandée du QCM : « …sauf sur un iPad ouvert avec un autre compte Apple ».

## Décisions antérieures touchées

**Aucune.**
- La variante ne demande pas l'arbitrage B : `DEMONSTRATION_POUR_UN_COMPTE` reste faux (`demonstration.ts` 54).
- D-061 (Google coupé de notre côté seulement) et la révocation Apple (D-065, rappel) ne changent pas.
- Seule l'option 3 de Q7 toucherait D-048 et D-052, point 3, si le porteur recopiait une ligne du journal à l'équipe.

## Limites et doutes

1. Je n'ai rien lancé : ni le serveur, ni les tests. « Élevée » veut dire : code et tests du dépôt concordants, jamais essayé en ligne.
2. L'innocuité d'un Apple touché par erreur suppose que le trio d'entrée n'a pas changé depuis l'entrée du porteur. C'est une hypothèse, je n'ai pas ouvert le dossier caché.
3. Que « Se connecter avec Apple » suive toujours le compte iCloud de l'appareil vient de ma mémoire.
4. Je ne sais pas si 5.5 est faite, ni avec quel compte Apple l'iPad est ouvert.
5. Une proche qui entrerait pendant la fenêtre de déconnexion ne déclencherait pas de message d'arrivée chez le porteur. Probable, non vérifié dans `cercles.ts`.
6. Observation pour l'orchestrateur, pas une recommandation : avec la variante, le code ne force plus à filmer après la deuxième révélation. Mais le message de 18h du soir filmé irait au compte de la vidéo : on vérifierait l'arrivée sur l'iPhone, pas sur le compte du porteur. Cela touche la lecture de 1.1 et de D-075, point 1.
7. À essayer avec une vraie personne : le porteur évite-t-il le bouton Apple, placé en premier, au moment de créer le compte ? Retrouve-t-il seul « J'ai déjà un compte » › Apple après l'effacement ?

Coût : 0 €.

Fichiers cités : `/home/user/elenchos/jeu/src/serveur/routes/entree.ts`, `/home/user/elenchos/jeu/src/serveur/demonstration.ts`, `/home/user/elenchos/jeu/src/base/migrations/0009-demonstration.sql`, `/home/user/elenchos/jeu/src/serveur/connexion.ts`, `/home/user/elenchos/jeu/src/serveur/routes/compte.ts`, `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts`, `/home/user/elenchos/jeu/src/serveur/revocation.ts`, `/home/user/elenchos/jeu/src/serveur/sessions.ts`, `/home/user/elenchos/jeu/public/app.js`, `/home/user/elenchos/jeu/public/ecrans/reglages.js`, `/home/user/elenchos/jeu/public/ecrans/compte.js`, `/home/user/elenchos/jeu/tests/socle/demonstration.test.ts`, `/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md`, `/home/user/elenchos/docs/etape-6/chemin-app-store.md`.
