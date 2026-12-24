<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La page « Si les données fuient » et D-137 : le rapport du Vérificateur

## VERDICT : OK avec corrections mineures

Le choix « rouvrir sans supprimer » est juste, bien attribué, et ne contredit aucune décision du porteur. Mais la ligne à dire au porteur (D-137, point 4) dit le contraire de la page : elle doit être corrigée avant de partir. Les autres corrections sont des retouches de texte, à la main de l'orchestrateur.

## NOTE DE CLARTÉ : 6/10

Les ajouts sont en français courant. Mais la ligne `SECRET_SESSION` porte maintenant environ 340 mots dans deux cellules de tableau, et son ordre n'est pas celui des gestes.

## Les huit contrôles

**1. Exactitude.** Quatre écarts (corrections 1 à 4), plus deux oublis dans D-137 (correction 5). Le reste est fidèle aux rapports de Back-end et de Juridique.

**2. Décisions modifiées.** D-137 dit juste ce qu'il modifie.
- La dernière puce de D-126 « À aligner » (journal, l. 3329) est bien celle visée ; la puce de `jeu/DECISIONS-TECHNIQUES.md` reste due.
- Les décisions dites « tenues » le sont : rien n'est effacé, donc D-102 point 3 ne joue pas, et la délégation de D-102 point 1 suffit. Pas de QCM nécessaire.
- La phrase de l'écran de l'iPhone est citée mot pour mot (`docs/etape-6/mots-etape2.md`, l. 349).

**3. Décisions écartées réintroduites.** Rien à signaler.

**4. Lignes rouges (§9).** Rien à signaler, avec une réserve : je n'ai pas relu le §9 (voir Limites). Les ajouts ne touchent ni au jeu ni à ses écrans.

**5. Sur-promesses.** Une : « pour prévenir chaque joueur » (correction 3).

**6. Clarté.** Corrections 2 et 4.

**7. Format.** Rien à signaler pour les ajouts. « Non encore relue » est à retirer de l'en-tête au départ de la page.

**8. Niveau d'exigence et circuit.**
- Circuit tenu : auteur, Back-end, Juridique, Cohérence, puis cette passe.
- Synthèse des avis conforme à la règle : chaque position est attribuée, le désaccord puis le ralliement de Juridique sont dits, dans D-137 comme dans la note d'équipe.
- Ce qui manque pour le niveau visé : la condition que Juridique met à son ralliement (correction 5 a).

## CORRECTIONS PROPOSÉES

### Correction 1. D-137, point 4 : la ligne à dire au porteur est fausse

Elle dit « sans déconnecter tout le monde ». La page dit l'inverse, même ligne, colonne de droite : « Tout le monde est déconnecté et se reconnecte avec Apple ou Google ». La confusion vient sans doute du nom de la fonction, `toutDeconnecter`. Ce qu'on ne fait pas, c'est effacer les abonnements au message de 18h.

Faut-il dire la limite de l'iPhone ? Oui, en une phrase. C'est le seul prix du choix, un écran du jeu dira faux pendant ce temps, et « vous pouvez revenir sur ce choix » n'a de sens que si le porteur connaît ce prix. Juridique la classe « à surveiller » (écart de loyauté, art. 5.1.a).

- Actuel : « Si la clé des connexions fuit, on rouvre le jeu sans déconnecter tout le monde ; vous pouvez revenir sur ce choix. »
- Proposé : « Si la clé des connexions fuit, vous la changez et tout le monde se reconnecte. On rouvre ensuite le jeu sans effacer les abonnements au message de 18h : c'est par ce message qu'on préviendrait les joueurs. Le prix : pendant 30 jours au plus, un iPhone peut encore recevoir le message de 18h après « Me déconnecter », alors que l'écran dit qu'il s'arrête. Vous pouvez revenir sur ce choix. »

C'est plus long qu'« une ligne », mais chaque phrase porte une idée. Si l'orchestrateur veut une seule ligne, garder les deux premières phrases et la dernière, et mettre la troisième dans le même message, juste après.

« avec la phrase du message à part » (D-137, point 4) : je ne comprends pas ces mots. À réécrire ou à retirer.

### Correction 2. Page, ligne `SECRET_SESSION`, colonne « Comment » : « Rouvrez le jeu » se lit comme un ordre immédiat

Lu en urgence, « Rouvrez le jeu : il n'y a rien d'autre à faire » contredit deux endroits de la page :
- le geste 3 : « On rouvre avec l'équipe, une fois la cause de la fuite réparée » ;
- les heures, écrites dans l'autre colonne : « jamais de 17h30 à 18h30 ».

De plus, « D'ici là » ne renvoie plus à rien : la phrase « Seul cas à nous signaler… » s'est glissée entre « 30 jours au plus » et lui.

- Actuel : « Une fois la clé changée, les anciennes connexions n'ouvrent plus rien. Rouvrez le jeu : il n'y a rien d'autre à faire. Le serveur efface leurs traces en 30 jours au plus. Seul cas à nous signaler avant de rouvrir : si la base a pu être modifiée par l'intrus. D'ici là, le message de 18h part encore vers les anciens appareils : c'est par lui que passerait l'avis aux joueurs (partie 4, pas encore construit). »
- Proposé : « Une fois la clé changée, les anciennes connexions n'ouvrent plus rien. Pour cette clé, il n'y a rien d'autre à faire avant de rouvrir, avec l'équipe et aux heures dites à droite. Seul cas à nous signaler avant de rouvrir : si la base a pu être modifiée par l'intrus. Le serveur efface les traces des anciennes connexions en 30 jours au plus. D'ici là, le message de 18h part encore vers les anciens appareils : c'est par lui que passerait l'avis aux joueurs (partie 4, pas encore construit). »

### Correction 3. Page, même cellule : « chaque joueur » promet trop, dans une phrase destinée à la CNIL

La partie 4, point 2, dit : « Ce message n'atteint que ceux qui ont accepté le message de 18h. »

- Actuel : « …la clé changée a fermé les anciennes connexions, et vous les gardez pour prévenir chaque joueur. »
- Proposé : « …la clé changée a fermé les anciennes connexions, et vous gardez leurs traces pour prévenir, un par un, les joueurs qui reçoivent le message de 18h. »

### Correction 4. Page, même ligne : les heures sont dans la mauvaise colonne (longueur et ordre)

Le geste 6 renvoie aux « heures de sa ligne ». Elles sont à la fin de « Ce qui casse », après 120 mots. Déplacer, sans changer un mot, de « L'équipe choisit l'heure avec vous » jusqu'à « un titre départagé au sort pourrait changer. », en tête de la colonne « Comment », juste après « Jeu coupé, rien ne presse. »

Dans « Ce qui casse », la phrase « Le message de 18h continue, même vers un appareil déconnecté ; le toucher ramène à l'accueil. » redit la colonne de gauche. La raccourcir :
- Proposé : « Le message de 18h arrive encore sur un appareil déconnecté ; le toucher ramène à l'accueil. Sur un iPhone, il arrive aussi après « Me déconnecter », jusqu'à 30 jours, alors que l'écran dit qu'il s'arrête. »

Les quatre derniers mots mettent la page d'accord avec D-137 (« Une limite, rare »).

### Correction 5. D-137 : trois oublis

**a. La condition de Juridique** (`fuite-page-juridique.md`, partie 1, « Une condition »). Son ralliement suppose que le message exceptionnel de 18h soit construit et envoyé dans les meilleurs délais. Niveau donné par Juridique : « à traiter avant le lancement public ». D-137 ne le reprend pas.
- À ajouter au point 1, après la puce sur Juridique : « Condition de Juridique : ce raisonnement suppose que le message exceptionnel de 18h (D-078 point 2) soit construit et envoyé dans les meilleurs délais. Il ne l'est pas encore : à traiter avant le lancement public. »

**b. « Reste dû » (point 3)** oublie quatre choses :
- les deux phrases que l'auteur classe « fausses, ou en écart avec une décision » (son rapport, partie 4, points 1 et 2) : en partie 6, « ni une sauvegarde restaurée sans l'équipe », face à D-120 point 2 ; au geste 3, « Le jeu reste coupé, même si Scalingo redémarre le serveur », faux après une sauvegarde restaurée. Ce sont les plus graves de sa liste ;
- la ligne `SCALEWAY_CLE_SECRETE`, le jour où la voie e-mail s'allume (Back-end, partie 1) ;
- la vérification que Juridique n'a pas faite : la bascule du message de 18h des Réglages coupe-t-elle aussi l'envoi par une ancienne ligne ? C'est le seul recours d'un joueur d'iPhone face à la limite, hors des réglages du téléphone ;
- la question de la correction 6 ci-dessous.
- Proposé, à ajouter au point 3 : « les deux phrases que l'auteur juge fausses ou en écart (son rapport, partie 4, points 1 et 2 : la sauvegarde restaurée « sans l'équipe », face à D-120 point 2 ; « le jeu reste coupé », faux après une restauration) ; la ligne `SCALEWAY_CLE_SECRETE`, à l'allumage de la voie e-mail ; à vérifier par Back-end : la bascule du message de 18h coupe-t-elle aussi une ancienne ligne ; et, les deux clés changées ensemble, un joueur de Chrome doit-il se reconnecter pour retrouver le message. »

**c. Le cas de la base modifiée.** D-137 dit « à nous signaler avant de rouvrir », puis « supprimer viendrait alors après l'avis », donc après la réouverture. Les deux ne s'accordent qu'avec la précision de Juridique.
- À ajouter à cette puce : « Ce cas relève de la restauration (D-120). »

### Correction 6. Les deux clés changées ensemble : une question à Back-end (hypothèse, non vérifiée)

Si l'onglet **Environment** de Scalingo fuit, c'est le cas le plus probable : `SECRET_SESSION` et les clés de Chrome ont fui ensemble. Le joueur de Chrome est alors déconnecté, et son abonnement est mort.

La page dit qu'il retrouve le message « dès qu'il rouvre le jeu, sans rien toucher ». D'après Back-end (partie 3), le réabonnement suit la relecture de l'état, après la connexion. Il devrait donc d'abord se reconnecter avec Google. Je n'ai pas lu le code.

- Si Back-end confirme, ajouter à la ligne VAPID, colonne « Ce qui casse », après « sans rien toucher. » : « Si la clé des connexions a été changée aussi, il doit d'abord se reconnecter avec Google. »
- Et en partie 4, point 2 : « …qu'une fois le jeu rouvert par lui, et lui reconnecté si la clé des connexions a changé aussi ; »

### Correction 7. En-tête et note d'équipe

- En-tête : retirer « , non encore relue » au départ de la page.
- Note d'équipe : remplacer « à relire par le Vérificateur, sur le modèle de D-071 » par le renvoi à ce rapport et son verdict.
- D-137, en-tête : « puis par le Vérificateur » devient « puis par le Vérificateur (OK avec corrections mineures, faites) », une fois les corrections posées.

## CE QUI EST CORRECT (à ne pas retoucher)

- Les neuf corrections de Cohérence sont posées, mot pour mot ou très près : paragraphe « Décisions antérieures touchées », presse-papiers et liste « jamais » de la ligne VAPID, limites, « passerait… pas encore construit », partie 4 point 2, le cas de la base modifiée, « abonnements de Chrome » en partie 3, « À 0 conteneur », « connexions » à la place de « sessions ».
- La ligne `VAPID_CLE_PRIVEE` est fidèle au guide `porte-web-allumer.md` : étapes 2 à 4 et 6, nom du fichier, clé USB, « Ne créez pas d'autres clés », la seconde interdiction (« Supprimer ou changer les deux clés… »), et la suppression suivie d'un redémarrage, nécessaire pour que la page des clés revienne.
- « À 0 conteneur, ces étapes attendent la réouverture », sans ▲ : Cohérence demandait une confirmation de Back-end, que je n'ai pas trouvée. La phrase découle du sens même de « 0 conteneur » : aucune page n'est servie. Interprétation raisonnable, à laisser.
- Le geste 6, « Seule exception à « toute heure » : `SECRET_SESSION` », reste juste avec la ligne VAPID.
- Dans D-137 : l'attribution des raisons à Back-end, la mention « modifie D-126 », la liste des décisions tenues, la limite de l'iPhone avec la phrase de l'écran, la correction possible plus tard et sa réserve (« à confirmer par Cohérence »).
- L'ordre des gestes 1 à 6 de la partie 2 n'est pas touché et reste bon.

## Décisions antérieures touchées

Aucune par ce rapport. D-137 modifie la dernière puce de D-126 « À aligner », et le dit. La correction 1 change la ligne due au porteur au titre de D-102 point 1.

## Limites

- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, contre le socle commun : le délai de 8 minutes ne le permettait pas. Lus : D-102, D-125, D-126 (« À aligner »), D-137, et le §9 non relu. Une décision hors de cette liste a pu m'échapper. D-078, D-101, D-109, D-117 et D-120 ne sont connus que par les rapports de Cohérence, de Back-end et de Juridique.
- **Rien sous `jeu/`.** Aucun fait de code n'est vérifié par moi. Tout repose sur Back-end, qui a lu sans rien exécuter, et qui n'avait pas le code de l'intégration 3.
- **La correction 6 est une hypothèse**, tirée d'une phrase de Back-end. Elle ne s'écrit qu'après sa confirmation.
- **Pas de `git diff`** : je n'ai pas d'outil de commande. J'ai lu la page entière. Une modification du 24 décembre hors des endroits nommés dans le brief a pu m'échapper.
- **Le droit** : je ne juge pas la lecture de l'article 34 par Juridique, cité de mémoire et non avocat. Sa propre question reste ouverte : comment qualifier, dans la notification, le choix de garder les sessions.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- **À tester avec de vraies personnes** : le porteur, en lisant la ligne `SECRET_SESSION` sous pression, sait-il quoi faire et quand rouvrir ? Un joueur d'iPhone qui reçoit le message de 18h après « Me déconnecter » comprend-il pourquoi, et sait-il le couper ?

Fichiers lus :
- docs/etape-6/sortie/si-les-donnees-fuient.md
- docs/decisions.md (extraits)
- docs/etape-6/sortie/porte-web-allumer.md
- docs/etape-6/rapports/fuite-page-24-decembre-construit.md
- docs/etape-6/rapports/fuite-page-backend.md
- docs/etape-6/rapports/fuite-page-juridique.md
- docs/etape-6/rapports/fuite-page-coherence.md
- docs/etape-6/mots-etape2.md (l. 349)
