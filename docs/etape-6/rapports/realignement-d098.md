<!-- Rapport de réalignement (les documents réalignés sur D-098), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les documents réalignés sur D-098

Quatre fichiers sont modifiés, rien n'est commité. Le code et `docs/decisions.md` n'ont pas été touchés. Chaque passage changé finit par « (D-098) ». Dans le message au porteur, D-098 n'apparaît que dans les renvois de fin, comme le veut D-082. Rien de neuf n'est décidé.

**Vérification par grep.** Dans `chemin-app-store.md`, `prochaines-etapes-famille.md` et `pas-a-pas-app-store.md`, il ne reste aucune mention de TestFlight pour les proches avant la sortie. Les mentions qui restent sont de cinq sortes :
- le TestFlight du porteur (ses fabrications, l'installation, le numéro de version, l'iPad) ;
- les listes de sources d'origine, qui citent le fichier `testflight-proches-gestes.md` ;
- les notes de réalignement elles-mêmes (« sans TestFlight ») ;
- le nom de clé de code `publique.invitationTestflight` ;
- les étapes 1 et 2 du message à la famille, qui ne concernent que le porteur.

Dans `etape3-relecture-apple.md`, 35 mentions restent : c'est voulu, la ligne de tête les déclare sans objet.

## Passages changés

**`docs/etape-6/chemin-app-store.md`**
- En-tête : rien → une note datée. Elle dit que le document a été réaligné sur D-098 et nomme le renversement : il recommandait le même jour la relecture des testeurs.
- Résumé, point 3 : « reste le oui ; sans le lien, ni relecture des testeurs… » → « accord écrit donné le 23 ; reste à fabriquer le lien (`lien-relecteur-seul.md`) ; sans lui, ni vidéo ni envoi ».
- Résumé, point 4 : « demander aujourd'hui la relecture des testeurs » → « les proches sur iPhone attendent l'App Store » ; le renversement est nommé ; le proche déjà invité attend la sortie.
- Résumé, point 7 : « aucun proche avant la vidéo, père compris » → la contrainte ne touche plus que le père.
- Partie 1, présentation : trois voies A, P, C → deux voies, A et C. La voie P est retirée, « A P » devient « A » et « A P C » devient « A C ».
- Le 23 : la ligne « demande de relecture pour les testeurs (5.6) » est retirée. Prix et lien : « reste le oui » → « oui donné » ; le guide du lien devient `lien-relecteur-seul.md`.
- Le 24 :
  - « page d'invitation qui parle de TestFlight » → « page qui dit qu'Elenchos arrive bientôt » (rapport d'UX) ;
  - « l'ajouter au groupe Proches » est retiré (3+3+3 min → 3+3 min) ;
  - la ligne « réponse d'Apple pour les testeurs » est retirée.
- Les 25 et 26 : « premières invitations (iPhone si version de test acceptée, et père) » → « première invitation du père ; les proches sur iPhone attendent la sortie ».
- La sortie :
  - « cesse de parler de TestFlight » → « cesse de dire qu'Elenchos arrive bientôt » ;
  - « commande payante, dite avant » → « commande déjà acceptée » ;
  - « passage des proches de TestFlight à l'App Store (fin de 5.6) » → « invitation de chaque proche sur iPhone ; le proche déjà invité en reçoit une nouvelle s'il le faut » ;
  - « un nouveau proche… sans TestFlight » → « un proche ».
- Partie 2, condition 1.8 : « oui à recueillir, premier blocage » → « faite ».
- 3.1 : deux phrases sur les proches restés dans TestFlight jusqu'à la 1.0.1 → aucun proche ne perd les écrans.
- 3.3 : « le guide et 5.6 ne parlent que des iPhone » → l'encadré du guide parle désormais du père, seul proche qui peut entrer avant la sortie.
- 3.4 : notes « relecture des testeurs (5.6, geste 3) » → la colonne du milieu est sans objet ; seules les notes de l'App Store sont à préparer ; le texte C reste une base.
- 3.6 : « la description de test reste vraie » → rien à écrire dans TestFlight.
- 3.7, points 3, 4, 6 et 7 : rafraîchis (lien du 23, encadré du père, page « arrive bientôt », geste 4 de 6.1) et marqués « fait le 23 décembre ».
- 4.1 : « Demander la relecture des testeurs (recommandé) » → « retirée », en un paragraphe qui renvoie aussi à l'étude du navigateur, déconseillé. Le titre de la partie 4 devient « Les choix… ».
- 4.2 (la variante de la vidéo) : son gain ne vaut plus que pour le père, et le QCM est réécrit dans ce sens. J'ai ajouté une ligne : la proposer encore est à juger par l'orchestrateur.
- Partie 5 : ligne 1 « dans l'heure » → « fait, accord écrit ». Ligne 2 (guide 5.6 et notes des testeurs) → retirée. Ligne 8 → la page « arrive bientôt » et la page `/`, avec les mots exacts du rapport d'UX.
- Partie 6, les gestes du porteur (numéros gardés) :
  - geste 3 → « fait » ;
  - geste 4 → « aujourd'hui ou demain, pas entre 17h30 et 18h30 » ;
  - geste 5 « demander la relecture pour vos proches » → « dire à votre proche déjà invité d'attendre la sortie » ;
  - geste 10 : le groupe « Proches » est retiré ;
  - geste 18 « lien TestFlight et invitations » → invitation du père seul ;
  - geste 19 « faire passer vos proches à l'App Store » → inviter chaque proche sur iPhone ;
  - total « environ 6 h » → « environ 5 h » ; les renvois sont mis à jour.
- Partie 7 : point 2 « proches le 24, très peu probable » → « avant la sortie : non » ; point 8 : prix accepté.
- Limite 6 : le proche déjà invité attend la sortie ; son lien de 7 jours ne marchera sans doute plus.
- Limite 10 : l'essai avec de vraies personnes porte sur la page « arrive bientôt ».
- Décisions touchées : la relecture des testeurs « appliquait » D-083 point 2 et est retirée ; une puce résume l'application de D-098 ; le renvoi à « 5.6, condition avant le geste 12 » est retiré.

**`docs/etape-6/prochaines-etapes-famille.md`** (message déjà lu par le porteur)
- En-tête : une note datée sur le réalignement, qui dit qu'il n'est pas encore relu.
- Étape 3 « Demander la relecture d'Apple » (informations de test, attente) → « Le lien pour la personne d'Apple qui relit le jeu » (l'envoi à l'App Store en a besoin ; prix accepté).
- Étape 4 « Avant la première invitation » → « Avant l'envoi à l'App Store, et avant d'inviter votre père » ; la vidéo est à tourner « avant que votre père y entre ».
- Étape 5 « proches par TestFlight » (lien TestFlight, installation, coupure) → « à la sortie sur l'App Store » : l'envoi, l'attente avec les dates estimées, la publication, une invitation par proche, et le proche déjà invité.
- Étape 6 : « n'a pas besoin de la relecture d'Apple » → « n'attend pas l'App Store ».
- Étape 7 : « je demanderai votre accord pour la commande » → « accord donné ; je redemanderai pour l'hébergement ».
- Renvois : le guide 5.6 est retiré ; ajout de `lien-relecteur-seul.md`, de `proches-avant-ou-a-la-sortie.md` et de D-098.
- Limites 1 (la date), 3 (le père avant la sortie) et 5 (prix vérifié et accepté) sont réécrites.

**`docs/etape-6/pas-a-pas-app-store.md`**
- En-tête : une phrase de réalignement, qui dit qu'il n'est pas encore relu.
- Encadré de la partie 3 « Si vos proches jouent avant l'App Store (5.6…) » → « Votre père dans Chrome : tournez cette vidéo avant de l'inviter ; vos proches sur iPhone entrent à la sortie ».
- 6.1, geste 4 « passage de TestFlight à l'App Store, fin de 5.6 » → « une fois 6.2 faite, envoyez son invitation à chaque proche ; le proche déjà invité en reçoit une nouvelle s'il le faut ».
- 6.2, ligne 470 « la page dit seulement de chercher Elenchos » → « la page dit encore qu'Elenchos arrive bientôt, et qu'il faut l'y chercher : c'est faux dès la sortie », d'après le rapport d'UX.
- 6.2, geste 4 : ajout de « Ne sautez pas ce geste : une faute dans la ligne remet, sans rien dire, la page arrive bientôt » (condition 2 du rapport d'UX).

**`docs/etape-6/sortie/etape3-relecture-apple.md`**
- Ajout d'une ligne en tête :
  - seule la partie 1 du message sert, désormais dans `lien-relecteur-seul.md` ;
  - les parties 2 à 4 du message ne servent plus depuis D-098 ;
  - restent valables, comme sources : la partie 4 du fichier (le prix, que `chemin-app-store.md` cite plusieurs fois), ainsi que le texte C et la partie 2, base des notes de l'App Store (`proches-avant-ou-a-la-sortie.md`, « Après les réponses ») ;
  - rien n'est effacé.

## Laissé, et pourquoi

- **Le « premier pas-à-pas ».** Dans le projet, c'est `pas-a-pas-etape1.md`, et le geste 5.6 n'y est jamais entré. Ses renvois étaient dans `pas-a-pas-app-store.md` (lignes 139 et 460) ; ce sont eux que j'ai retirés.
  - Il reste, hors liste, `pas-a-pas-etape1.md` ligne 456 : « jusqu'à votre première invitation d'un proche par TestFlight ». Depuis D-098, le premier vrai joueur avant la sortie serait le père dans Chrome.
  - Changer cette limite touche une règle de Juridique, celle des mots du journal du serveur. Je ne l'ai donc pas changée : c'est à faire avec Juridique. La ligne 490 est un historique.
- **Le numéro de portable.** Il n'apparaît pas dans `chemin-app-store.md`. Il n'est que dans le guide de l'étape 3 (« Avant de commencer » et geste 16), couvert par la ligne de tête.
- **Hors liste, encore contraires à D-098 :**
  - `sortie/testflight-proches-gestes.md`, le brouillon 5.6, qui n'a pas de mention « sans objet » ;
  - `sortie/echeances.md` ligne 20 (l'information des testeurs n'a plus d'objet) ;
  - `premier-jour-propositions.md` ligne 63 (la relecture des testeurs) ;
  - dans `pas-a-pas-app-store.md`, le prix encore « non vérifié ▲ » et « répondez oui » (en-tête, 1.8, titres 2 et 2.3, 6.3), alors que D-098 point 2 l'a accepté. Le brief limitait ce fichier au geste 5.6 et à la ligne 470.
- **Deux dépendances à relire :**
  - 6.2 et `chemin-app-store.md` décrivent la page « arrive bientôt » du rapport d'UX. Sur `main`, `pages.js` dit encore « Cherche « Elenchos » dans l'App Store… » : c'est vrai une fois la mise en ligne faite.
  - « Inviter après 6.2 », au geste 4 de 6.1, suit l'ordre du tableau de la sortie de `chemin-app-store.md`. C'est à confirmer par Cohérence.
- **Gardé tel quel :** les listes de sources d'origine, la limite 2 de `chemin-app-store.md` (les délais d'Apple, une question de sources), et les étapes 1 et 2 du message à la famille, qui ne concernent que le TestFlight du porteur.
