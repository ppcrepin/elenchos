<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : D-109, la déconnexion dans la version navigateur

## Verdict

**OK avec corrections.** Le fond est juste et la délégation suffit. Trois phrases disent le comportement d'aujourd'hui moins exactement que le code (corrections 1 à 3) ; la ligne au porteur tient, avec deux retouches de mots (corrections 5 et 6).

**Note de clarté : 7/10.** L'entrée est dense mais lisible pour l'équipe. La ligne au porteur est courte et sans code ; « à deux endroits » reste vague.

## Réponses aux six points demandés

1. **Les dix corrections de Cohérence sont appliquées**, les 1, 2, 4, 5, 6, 7, 8 et 9 mot pour mot, la 3 avec « Étend » et « Rien n'en est retiré », la 10 en trois phrases au lieu d'une. La 8 garde bien le repli d'UX, et l'en-tête le dit.
2. **Le comportement d'aujourd'hui** : vrai dans l'ensemble, trois écarts (corrections 1 à 3). J'ai suivi le code : `jeu/public/ecrans/reglages.js` 268-276, `jeu/public/app.js` 150-188, 348-366 et 539-549, `jeu/public/client.js` 64-69 et 132-138, `jeu/web/natif-web.js` 356-371 et 460-466, `jeu/src/serveur/routes/reglages.ts` 206-213.
3. **Décisions touchées** : D-099 point 2, D-105 point 1 et D-108 point 5 sont nommées, avec le bon verbe. Je n'en trouve aucune autre. C6, C7 (lignes 972-973) et C2 (ligne 934) de `jeu/CONTRAT.md` sont compatibles ; seule C6 est à réécrire, et l'entrée le dit.
4. **La délégation suffit** (D-102 point 1) : UX a posé deux options, l'entrée retient la recommandée, elle est renversable et dite après coup. **Rien ne relève de D-102 point 3** : aucune dépense, aucun geste sur les comptes du porteur, aucun envoi, aucune invitation, rien d'effacé pour de bon (le serveur ferme une session, `fermerSession`, rien d'autre), ni promesse ni vision. Les deux joueurs sur un même téléphone restent bien renvoyés au porteur.
5. **La ligne au porteur** : sans code ni sigle, une idée par phrase, courte. Sur le fond :
   - **« Rien n'est perdu » tient, à la lecture du code.** Le compte, les réponses et le cercle restent au serveur. Après la reconnexion, le jeu se réabonne seul au message de 18h : `oublierJeton` remet `abonnementEnvoye` à faux (`app.js` 356), et `preparerMessage` renvoie l'abonnement dès que l'accord de Chrome est « accordé » (`app.js` 263-271). Se déconnecter ne retire pas cet accord. La marque du garde-fou est tombée, donc rien ne bloque l'essai.
   - **Deux réserves.** Aucun test ne joue « se déconnecter, se reconnecter, le message revient » (cherché dans `jeu/tests/navigateur/`), et rien n'a été vu sur un vrai Chrome Android. Si le réabonnement échoue, c'est en silence (`dire` faux). D'où les corrections 4 et 6.
   - **« Même s'il l'a ouvert à deux endroits » est vrai aujourd'hui dans le parcours normal**, où l'icône et Chrome partagent la même session : l'autre page montre déjà l'accueil à son retour au premier plan. C'est faux seulement dans le cas rare de deux connexions séparées, jusqu'à la construction du point 3. L'entrée doit porter cette réserve (correction 2), comme Cohérence le demandait.
6. **Niveau d'exigence** : oui après corrections. Le principe « un geste vaut pour tout le navigateur, un événement sans geste ne touche que sa page » est le bon, et l'option écartée l'est pour de bonnes raisons. Circuit respecté : UX, puis Cohérence. Lignes rouges du §9 et décisions écartées du §10 : rien à signaler.

## Corrections

### 1. Point 1 : « depuis n'importe quelle page » et « quel qu'il soit » ne sont pas encore vrais partout, et le point 3 ne commande pas le code

Aujourd'hui, une page qui n'a plus de jeton n'efface rien et ne retire pas l'abonnement, même sur « Me déconnecter » : `client.oublierJeton` sort sans effacer (`client.js` 67), et `app.js` 364 garde l'abonnement si le stockage range un autre jeton. Le geste et l'événement sans geste passent par la même fonction. La fenêtre est d'environ une seconde, donc sans gravité. Mais écrire la règle et un test ne suffit pas : il faut séparer les deux chemins dans le code. UX le dit (« ce qui marche par accident doit devenir la règle »), l'entrée non.

- Phrase actuelle (point 1) : « C'est ce que dit l'écran, inchangé (`jeu/web/textes-web.js`) : […] »
- À insérer juste avant : « Aujourd'hui, c'est vrai pour une page qui tient encore un jeton, et seulement parce que le serveur répond « ok » même sans session (seconde revue, constat 1). Une page qui a perdu son jeton n'efface rien : ce cas est à construire (point 3). »
- Phrase actuelle (point 3) : « Front-end fait de ce comportement la règle écrite (`jeu/CONTRAT.md`, C6, réécrite d'après l'avis d'UX) et prouvée (un test dont le faux serveur répond comme le vrai à « Me déconnecter »). »
- Phrase proposée : « Front-end fait de ce comportement la règle écrite (`jeu/CONTRAT.md`, C6, réécrite d'après l'avis d'UX), codée (le geste « Me déconnecter » ne passe plus par les gardes des onglets, qui ne valent que sans geste) et prouvée (un test dont le faux serveur répond comme le vrai à « Me déconnecter »). »

### 2. Point 1 : la phrase « D'ici là » est trop large d'un côté, trop douce de l'autre

- Une autre page qui partage la même session (le cas normal : l'icône et Chrome) montre déjà l'accueil à son retour au premier plan : `GET /api/etat` répond « aucune », et `actualiser` la ramène à l'accueil (`app.js` 160-173). Seule une page qui tient une autre session reste en place.
- Cette page ne « reste » pas seulement « affichée » : elle reste connectée et l'on peut y jouer (seconde revue, partie 5 : « continue de jouer » ; avis d'UX : « la personne qui passe sur cette page voit le jeu du joueur »). C'est le défaut même qui fait écarter l'autre option ; il faut le dire.

- Phrase actuelle : « D'ici là, une autre page déjà ouverte reste affichée, sans message de 18h, jusqu'à sa prochaine ouverture (seconde revue, partie 5). »
- Phrase proposée : « Une page qui partage la même session, le cas normal de l'icône et de Chrome, montre déjà l'accueil à son retour au premier plan. D'ici la construction, une page qui tient une autre session reste connectée : on peut y jouer, sans message de 18h, jusqu'à sa prochaine ouverture à froid (seconde revue, partie 5). Ce cas demande deux connexions séparées. »
- Ajout au point 4, après la ligne : « La ligne est vraie aujourd'hui dans le parcours normal ; dans le cas de deux connexions séparées, elle ne le sera qu'après la construction du point 3. »

### 3. Point 2 : « désormais » fait croire à du neuf, alors que le code le fait déjà

Le constat D porte sur un comportement existant (`natif-web.js` 462-463, `CONTRAT.md` ligne 934). L'entrée le valide ; elle ne le commande pas. Il reste deux commentaires à aligner, demandés par UX et absents du point 3.

- Phrase actuelle : « à « Me déconnecter », à « Tout effacer », et désormais quand une session disparaît sans geste. »
- Phrase proposée : « à « Me déconnecter », à « Tout effacer », et quand une session disparaît sans geste. Ce troisième cas est déjà dans le code (première revue, constat D) : il est validé ici, rien n'est à construire. Front-end aligne seulement les commentaires de `jeu/web/natif-web.js`, lignes 365 et 460. »

### 4. Point 3 : ajouter la preuve du retour du message

« Rien n'est perdu » repose sur un réabonnement que personne n'a joué.

- Ajout proposé, après « (avis d'UX, limite 6). » : « Il ajoute un test : après « Me déconnecter » puis une reconnexion, l'abonnement repart au serveur sans geste du joueur. »

### 5. Ligne au porteur : « à deux endroits » est vague

Un lecteur neuf peut comprendre « sur deux téléphones », ce qui serait faux. D-082 demande un exemple concret.

- Phrase actuelle : « Cela vaut même s'il l'a ouvert à deux endroits. »
- Phrase proposée : « Cela vaut même s'il l'a ouvert deux fois sur ce téléphone, par l'icône et dans Chrome. »

### 6. Ligne au porteur : « Rien n'est perdu » et « Un choix fait »

- « Rien n'est perdu » tient à la lecture du code, mais le retour du message n'est ni testé ni vu sur un vrai téléphone. Le mot de l'écran, validé, ne suppose rien. Retouche conseillée, non bloquante.
  - Phrase actuelle : « Rien n'est perdu. »
  - Phrase proposée : « Rien n'est effacé. »
- La première phrase ne dit pas qui a choisi. Cohérence voulait que le porteur sache que c'est un choix de l'équipe.
  - Phrase actuelle : « Un choix fait pour le jeu de votre père, dans Chrome. »
  - Phrase proposée : « J'ai fait un choix pour le jeu de votre père, dans Chrome. »

Ligne complète après corrections 5 et 6 : « J'ai fait un choix pour le jeu de votre père, dans Chrome. S'il touche « Me déconnecter », le jeu s'arrête sur tout son téléphone. Cela vaut même s'il l'a ouvert deux fois sur ce téléphone, par l'icône et dans Chrome. Pour reprendre, il se reconnecte avec Google. Rien n'est effacé. »

### 7. Titre : la seconde moitié porte encore l'ambiguïté levée par la correction 2 de Cohérence

Quand le garde-fou retire l'abonnement, la marque naît (`natif-web.js` 435-441). Le titre, lu seul, dit l'inverse.

- Titre actuel : « […] ; la marque du garde-fou part quand la page retire l'abonnement »
- Titre proposé : « […] ; la marque du garde-fou part aussi quand une session disparaît sans geste »

## Ce qui est correct, à ne pas retoucher

- Les phrases d'écran citées, mot pour mot (`textes-web.js` ligne 63).
- Le principe du point 1 et sa règle sans geste : conformes à `app.js` 539-549 et à `client.js` 137.
- « Ferme D-108 point 5 pour le comportement », « Étend D-099 point 2 », « Rien n'en est retiré ».
- Le repli d'UX au point 3, et « Rien de cela ne retient le père seul ».
- Le point 5 en entier. « Retrouver ton compte » sans « Créer mon cercle » est conforme à C11 (`CONTRAT.md` ligne 1005) ; lire D-094 point 3 comme « pas de création de cercle » est une interprétation raisonnable, je la laisse.
- « Le point 2 ne change rien à l'écran : il n'est pas dit à part. » : lecture raisonnable de D-102 point 1.

## Limites

1. Tout ce que je dis du comportement vient de la lecture du code. Je n'ai lancé aucun test, et rien n'a été vu dans un vrai Chrome sur Android.
2. Que Chrome garde son accord aux notifications après un désabonnement est une connaissance générale, non vérifiée ici. Le retour du message après reconnexion en dépend.
3. Je n'ai pas lu le serveur au-delà de la route de déconnexion. Que `GET /api/etat` réponde « aucune » et non 401 à un jeton fermé vient de la seconde revue.
4. De `docs/decisions.md`, j'ai lu en entier D-082 et D-094 à D-108 ; le reste par recherche. Je n'ai relu ni `docs/projet.md` en entier, ni `docs/vision.md`, ni `docs/produit.md` : l'entrée ne touche ni le parcours ni la vision d'après les passages lus et le relevé de Cohérence.
5. Je ne peux pas vérifier d'ici sur quel modèle je tourne, ni qu'il diffère de celui des auteurs. Second regard, pas regard indépendant.
6. À observer chez le père, comme le dit UX : s'il compte l'icône dans « ce téléphone ».

Fichiers relus : `/home/user/elenchos/docs/etape-6/decision-deconnexion-web.md`, `/home/user/elenchos/docs/etape-6/rapports/porte-web-deconnexion-ux.md`, `/home/user/elenchos/docs/etape-6/rapports/deconnexion-web-coherence.md`, `/home/user/elenchos/docs/etape-6/rapports/constats-24-revue.md` (constat D), `/home/user/elenchos/docs/etape-6/rapports/constats-24-revue-2.md`, `/home/user/elenchos/docs/decisions.md`, `/home/user/elenchos/jeu/web/natif-web.js`, `/home/user/elenchos/jeu/web/textes-web.js`, `/home/user/elenchos/jeu/public/client.js`, `/home/user/elenchos/jeu/public/app.js` (extraits), `/home/user/elenchos/jeu/public/ecrans/reglages.js` (extraits), `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts` (extrait), `/home/user/elenchos/jeu/CONTRAT.md` (C2, C6, C7, C11).

Je n'ai modifié aucun fichier, et je n'ai rien ouvert dans les dossiers « a-ne-pas-ouvrir ».
