<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Le guide de l'alerte et la page des fuites, version en ligne : le rapport du Vérificateur

## Verdict

**OK avec corrections mineures**, pour les deux pages. Aucune erreur de fait contre le code en ligne. Les corrections 2 à 4 changent quelque chose pour le porteur ; les autres sont de la mise au propre.

**Note de clarté** : guide 8/10 (gestes numérotés, exemples, phrases courtes ; deux passages denses, le geste 6 de la partie 2 et le premier paragraphe du « jour d'un vrai message »). Page des fuites : inchangée depuis ma dernière passe, les ajouts du 25 décembre sont courts et clairs.

## Ce que j'ai vérifié dans le code

Tout concorde, sauf mention :

| Affirmation | Source lue | Résultat |
|---|---|---|
| La commande et les phrases de l'essai (`heure`, `reglage`, `compte`, `horsLigne`, `appareil`, `refus`, « Essai envoyé à 1 appareil. ») | `jeu/outils/alerte-porteur.ts`, l. 5 et 34-45 | Mot pour mot, apostrophes courbes comprises |
| L'essai se lance de 18h30 à minuit | `alerte-porteur.ts`, l. 60-63 et 85 | Juste |
| L'ordre réglage, compte, envoyeur, appareils, refus ; « Le réglage est bon » pour « aucun appareil », « Essai manqué » et « Scalingo pas reconnu » | `jeu/src/serveur/alerte.ts`, l. 217-224 ; `alerte-porteur.ts`, l. 100-108 | Juste |
| L'essai part même jeu coupé ; la vraie alerte non | `alerte.ts`, l. 200 et 222 ; `planificateur.ts`, l. 525 | Juste |
| Un guillemet toléré de chaque côté, la virgule non ; 24 signes finissant par `Z` | `jeu/src/serveur/config.ts`, l. 168-173 et 291-296 | Juste |
| Une valeur illisible n'empêche pas le serveur de démarrer | `config.ts`, l. 400 (`peutDemarrer` ne dépend pas d'`ALERTE_PORTEUR`) | Juste : le geste ne peut pas arrêter le jeu |
| Vrai message de 9h à 17h30, une fois par jour, reprise jusqu'à 17h30, hors des filtres du message de 18h | `alerte.ts`, l. 22-24, 50 et 125-141 ; `planificateur.ts`, l. 73 et 520-522 | Juste |
| Les lignes `{"evenement":"menage","erreur":…}`, `{"evenement":"alerte","erreur":…}` et celle des `cercles vides` ; l'ordre des clés | `planificateur.ts`, l. 513 et 529 ; `jeu/src/base/menage.ts`, l. 133 ; `jeu/src/serveur/journal.ts`, l. 132-149 | Juste : la recherche `"menage","erreur"` trouve les bonnes lignes et laisse celles de l'alerte |
| Le mot d'erreur est un code, jamais un message | `journal.ts`, l. 160-171 | Juste, conforme à D-120 point 2 |
| `"pret"` et « reglages incomplets » | `jeu/src/serveur/principal.ts`, l. 109, 119-121 et 275 | Juste, avec une conséquence : voir correction 3 |
| Le fichier : `prepare_le`, le long texte, `compte`, `pseudo`, `cree_le` ; son nom | `jeu/src/serveur/emporter.ts`, l. 337-345 et 378 | Juste |
| « Emporter mes données », « Tes données », « Préparer le fichier » | `jeu/public/textes/reglages.js`, l. 125, 132-135, 223, 362 | Juste |
| Le texte du message | `jeu/src/contrat.ts`, l. 1095-1097 | Mot pour mot |
| La phrase du jeu coupé (page des fuites) | `jeu/public/textes/commun.js`, l. 107 | Mot pour mot |
| Les gestes de connexion cités (guide du lien de coupure, gestes 1 et 2 ; « Le lien pour la personne d'Apple », gestes 3 à 6, outil au geste 1) | `docs/etape-6/sortie/lien-coupure.md`, `lien-relecteur-seul.md` | Juste |
| Le prix | `docs/etape-6/sortie/etape3-relecture-apple.md`, l. 239-249 ; `docs/etape-6/sortie/echeances.md`, l. 8 | Juste. Le renvoi du guide écrit `echeances.md` sans dossier : le fichier est sous `sortie/` |

Les cinq corrections de Cohérence sur la page des fuites sont faites (partie 6, geste 3, journal des effacements, « nettoyage », « d'après Juridique »). Son ajout proposé pour la ligne `VAPID_…` ne l'est pas : correction 8.

## Le prix et la question d'accord

- **Le prix est bien dit dans le guide** : en tête, avant tout geste, avec la période gratuite, le prix courant et le pire cas. Le calcul tient.
- **Un point manque** : le guide dit « chaque essai ». Un lancement refusé (« Rien n'a été envoyé. ») est aussi une commande facturée, et le guide fait relancer dans plusieurs cas. Correction 2.
- **La question peut venir après.** Le guide interdit l'essai avant l'accord et annonce la question. Les gestes du matin coûtent 0 €. C'est aussi l'ordre voulu par D-082 : le message part seul, le QCM suit quand le porteur a dit qu'il a lu.
- **Trois conditions pour le QCM** (D-063 : le montant avec la demande) :
  1. Il redit le prix lui-même, sans renvoyer au guide.
  2. Il dit « chaque lancement, réussi ou non », et nomme les reprises : essai lancé trop tôt, réglage corrigé, après « Tout effacer », après une restauration.
  3. Il part avant le soir du premier essai, sinon le porteur reste bloqué à la partie 3.

## Corrections

### Guide de l'alerte

**1. L'en-tête (à faire avant l'envoi)**
- Actuel : « *Mis à jour le 25 décembre 2026 pour la version en ligne. Relu par Cohérence avant cette mise à jour ; pas encore par le Vérificateur. Il ne part pas avant cette relecture.* »
- Proposé : « *À jour pour la version en ligne depuis le 25 décembre 2026.* » Le circuit de relecture va dans les renvois.
- Raison : c'est une note d'équipe, fausse dès cette passe, en première ligne d'un texte pour le porteur.

**2. « Ce que ça coûte » : chaque lancement**
- Actuel : « Chaque essai est une commande ponctuelle chez Scalingo, comme celle du lien de coupure. »
- Proposé : « Chaque lancement de l'essai est une commande ponctuelle chez Scalingo, comme celle du lien de coupure. Un lancement refusé compte aussi. »
- Raison : D-063. Le guide fait relancer la ligne ; l'accord couvrira chaque lancement ; le guide doit dire la même chose.

**3. Partie 2, geste 6 : où regarder par rapport à `pret`**
- Actuel : « Cherchez ensuite `ALERTE_PORTEUR`. Aucune ligne écrite après votre redémarrage ne doit contenir ce mot. »
- Proposé : « Cherchez ensuite `ALERTE_PORTEUR`. Le serveur écrit ses lignes de démarrage à la suite, et `"pret"` vient à la fin. Regardez donc juste au-dessus de cette ligne `"pret"`, à la même minute : aucune ne doit contenir `ALERTE_PORTEUR`. »
- Raison : la ligne « reglages incomplets » s'écrit avant `pret` dans le même démarrage (`principal.ts`, l. 109-120, puis l. 275). Un lecteur qui vient de trouver `pret` regarde naturellement en dessous, n'y voit rien, et conclut à tort que le réglage est lu. L'essai du soir rattraperait l'erreur, mais au prix d'un jour perdu.

**4. « Le jour d'un vrai message », premier paragraphe : « toujours », et cinq idées en un bloc**
- Actuel : « Il part entre 9h et 17h30, une fois dans la journée. Il vous arrive même si vous avez coupé le message de 18h. Le toucher ouvre le jeu, qui n'en dit pas plus. Un message reçu avant 18h30 est toujours une vraie panne : l'essai ne part qu'après. Le soir, c'est une vraie panne si vous n'avez lancé aucun essai ce soir-là : votre iPhone, éteint dans la journée, l'a reçu tard. »
- Proposé :
  « Il part entre 9h et 17h30, une fois dans la journée. Il vous arrive même si vous avez coupé le message de 18h. Le toucher ouvre le jeu, qui n'en dit pas plus.

  Est-ce un vrai message, ou votre essai ?
  - Reçu entre 9h et 18h30 : c'est un vrai message. L'essai ne part qu'après 18h30.
  - Reçu le soir ou la nuit, sans essai lancé ce soir-là : c'est un vrai message. Votre iPhone, éteint dans la journée, l'a reçu tard.
  - Reçu tôt le matin, avant 9h, après un essai lancé la veille au soir : c'est cet essai, arrivé tard. »
- Raison : l'essai vit 8 heures chez Apple (`alerte.ts`, l. 52), comme le vrai message. Lancé à 23h50 vers un iPhone éteint, il arrive le lendemain avant 8h. « Toujours » est donc faux pour ce cas. Le porteur noterait une panne au registre pour rien.

**5. « Si l'essai bloque », deux dernières puces : ne pas relancer**
- Actuel : « Écrivez-nous : « Essai envoyé, rien reçu. » » et « … écrivez-nous seulement « une autre phrase ». »
- Proposé : ajouter à chacune « Ne relancez pas l'essai avant notre réponse. »
- Raison : les deux puces voisines le disent ; ici le porteur relancerait une commande payante sans que rien ait changé.

**6. Partie 3, geste 2 : ce que compte le nombre (léger)**
- Actuel : « Le nombre compte vos appareils qui reçoivent les messages du jeu. »
- Proposé : « Le nombre compte ceux de vos appareils pour lesquels l'envoi a été accepté. »
- Raison : le code rend le nombre d'envois acceptés, pas le nombre d'appareils (`alerte.ts`, l. 222-223). Avec un iPhone et Chrome, « 1 » veut dire que l'un des deux a été refusé. La phrase suivante (« Chacun doit alors recevoir le message ») reste.

### Page des fuites

**7. L'en-tête et la note d'équipe (à faire avant l'envoi)**
- Actuel, en-tête : « … (la phrase du jeu coupé, l'alerte du nettoyage, les départs des cercles), non encore relue. »
- Proposé : retirer « , non encore relue ». Dans la note d'équipe finale, remplacer « à relire par Cohérence puis par le Vérificateur, sur le modèle de D-071 » par le renvoi aux deux rapports du 25 décembre.
- Raison : faux après cette passe.

**8. Tableau, ligne `VAPID_…`, colonne « Ce qui casse » (léger)**
- Actuel : « Pas de message de 18h dans Chrome avant les clés neuves. »
- Proposé : « Pas de message de 18h, ni d'alerte du nettoyage, dans Chrome avant les clés neuves. »
- Raison : la ligne `APPLE_CLE_MESSAGES` renvoie le lecteur ici (« Dans Chrome, c'est la ligne des clés `VAPID_…` qui compte »), et il n'y trouve pas l'alerte. Le code l'envoie bien par cette voie (`alerte.ts`, l. 177-190). Déjà proposé par Cohérence.

## Les points du brief, un par un

- **Aucune demande de valeur, de clé, de lien ni de capture** : confirmé pour les deux pages. Chaque message attendu du porteur est une phrase fixe ou un code d'erreur. La puce « Toute autre phrase » a sa garde (adresse, mot de passe, valeur). La ligne sur `COMPTE_PORTEUR` interdit d'en écrire la valeur.
- **Décisions modifiées, décisions écartées, lignes rouges** : rien à signaler. L'alerte ne va qu'au porteur.
- **Ordre des gestes** : bon. `COMPTE_PORTEUR` est retiré avant le redémarrage, donc un seul redémarrage. Le fichier n'est effacé qu'au geste 7, après les relectures qui en ont besoin. Le redémarrage est le matin, l'essai le soir, hors de 17h30 à 18h30.
- **Sur-promesses** : une seule, « toujours une vraie panne » (correction 4). « Au pire, environ 2 centimes » est une interprétation raisonnable : Scalingo arrête une commande après une heure sans rien écrire, et l'outil n'écrit qu'une phrase.
- **Format** : « vous » au porteur, « tu » dans le texte du message ; aucun code de décision dans le corps ; pas de question dans le guide.
- **Circuit** : guide écrit par Back-end avec UX d'après ses renvois, relu par Cohérence. Rien à signaler.

## Ce qui est correct, à ne pas retoucher

- Le bloc « Ce que ça coûte », hors correction 2, et la phrase de l'accord.
- La liste « Ce que vous ne faites jamais » et le rappel final de la partie 3.
- La partie 1, geste 4 : l'exemple, la virgule, la mise en garde sur `"prepare_le"`.
- Les phrases de « Si l'essai bloque », toutes fidèles au code.
- « Ce que l'alerte ne voit pas » : les cinq cas de D-126 point 8, et sa dernière phrase.
- La ligne du registre et « un jour de message, une ligne ».
- Page des fuites : « Ce qui n'est pas une fuite, d'après Juridique », la ligne `ALERTE_PORTEUR` dans « À laisser tels quels », les deux phrases sur la restauration.

## Décisions antérieures touchées

Aucune. La correction 2 applique D-063.

## Limites

- **Sources lues en partie.** Je n'ai pas relu `docs/decisions.md` en entier, ni `docs/projet.md`, ni `docs/vision.md` : vingt minutes visées. Lus dans le journal : D-063, D-141, l'en-tête de D-120, et D-126 point 8 par extraits. D-048 et D-052 : je me fie à la citation de Cohérence.
- **Rien n'a tourné.** Tout est lu dans le code de la branche de travail, que le brief dit identique à la version en ligne pour `jeu/` ; je n'ai pas d'outil pour le contrôler.
- **Non vérifié dans le code** : « Le toucher ouvre le jeu, qui n'en dit pas plus » ; « `COMPTE_PORTEUR` sans effet dès qu'un compte existe » (`connexion.ts` non ouvert) ; les faits de la page des fuites autres que la phrase du jeu coupé et la voie d'envoi de l'alerte.
- **Correction 4** : le cas de l'essai arrivé le lendemain matin est déduit de la durée de vie de 8 heures dans le code, pas observé sur un téléphone.
- **Hors sources, à essayer avec le porteur** :
  - le message s'affiche-t-il si Elenchos est ouvert à l'écran au moment de l'essai ? Si non, « rien reçu au bout de dix minutes » sera un faux signal ;
  - après un changement d'iPhone ou une réinstallation, faut-il refaire l'essai ? Le guide ne nomme que « Tout effacer » et la restauration, comme D-126 ; à demander à Back-end ;
  - le geste 6 sur le vrai onglet Logs : y retrouve-t-on les lignes par Ctrl+F, et l'heure en début de ligne ?
- **Les écrans marqués ▲** restent non vus, chez Scalingo comme sur l'iPhone.
- **Le prix** vient des pages lues le 23 décembre ; la fin de la période gratuite est approximative.
- Aucune recherche n'a porté sur `docs/` ou `jeu/` en entier. Rien n'a été ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.

Fichiers relus : `docs/etape-6/sortie/alerte-du-nettoyage.md`, `docs/etape-6/sortie/si-les-donnees-fuient.md`.
