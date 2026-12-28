# Si votre Gmail sert déjà au compte de test (secours du mardi 29)

*Pour l'équipe. Écrit le 28 décembre 2026 vers 17h15 par UX (`rapports/gmail-compte-de-test-ux.md`, puis `rapports/gmail-refus-numero-ux.md`), d'après Back-end (`rapports/avant-les-onglets-backend.md`, `rapports/fusion-et-effacement-compte-de-test-backend.md`). Relu par Cohérence (`rapports/gmail-compte-de-test-coherence.md`, compatible avec réserves) et par le Vérificateur (`rapports/gmail-compte-de-test-verificateur.md`, OK avec corrections) ; corrections appliquées ; le texte assemblé est relu à son tour par Cohérence (`rapports/si-le-gmail-est-pris-coherence.md`, compatible avec réserves) et par le Vérificateur (`rapports/si-le-gmail-est-pris-verificateur.md`, OK avec corrections) ; corrections appliquées, sauf un point tranché par l'orchestrateur (la pause, D-194 point 4). Décision : D-194.*

## L'aiguillage

Réponse du porteur au message « Une vérification pour demain » (envoyé le 28 décembre vers 16h30) :

- « Android : Apple. » ou « Android : Google, avec un autre compte Google. » : répondre seulement « Merci. Rien ne change pour demain. » Les morceaux du mardi 29 restent tels quels.
- « Android : Google, avec mon Gmail habituel. » : le message 1, version [H].
- « Android : je ne sais pas. » : le message 1, version [S].
- Après son « J'ai lu » : le QCM 1, dans la variante de la même version.
- Choix « Nouveau compte Google » : le morceau A. Après « Nouveau Gmail créé. », appliquer à `morceaux-mardi-29.md` la partie « Les phrases à changer après A », commit, puis une ligne au porteur : « Merci. Les messages de demain parlent maintenant du nouveau Gmail. »
- Après « Google refuse le numéro. » : le message 2, puis le QCM 2 après son « J'ai lu ».
- Choix « Réessayer sur l'iPhone » : le morceau A sur l'iPhone. Après « Nouveau Gmail créé. », comme après le morceau A.
- Après « Google refuse encore le numéro. » : le message 3, puis le QCM 3 après son « J'ai lu ».
- Choix « Reporter à mercredi » (QCM 2 ou 3) : le déroulé écrit sous le QCM 2.
- Choix « Effacer le compte de test » : le morceau B, ce soir après 18h30, ou demain matin avant le morceau 6.1. Pour le serveur, ces deux moments tombent dans le même jour de jeu (Back-end). Les morceaux du mardi 29 restent tels quels.
- Demain, pendant 6.3, après « Ce n'est pas le Cercle de démonstration. » : le morceau 6.3 bis, quel que soit le choix d'aujourd'hui.
- Rien ne part de 17h30 à 18h30.

## Message 1 (seul)

> **Un autre compte Google pour la vidéo**
>
> Demain, vous filmez avec un compte de passage, créé avec Google.
> [H] Votre Gmail habituel ne peut pas servir : il est déjà lié au compte de test d'Android.
> [H] Avec lui, Elenchos vous ferait entrer dans ce compte de test, donc dans votre vrai cercle.
> [S] Votre Gmail habituel est peut-être lié au compte de test d'Android.
> [S] Si c'est le cas, Elenchos vous ferait entrer dans ce compte de test, donc dans votre vrai cercle.
> Le cercle de démonstration n'apparaîtrait pas, et le film serait impossible.
> [S] Un compte Google neuf évite la question.
>
> Deux voies existent.
> - **Un autre compte Google**, créé ce soir sur votre PC. C'est gratuit. Comptez 10 minutes. Google demandera peut-être votre numéro de téléphone. Votre cercle ne change pas.
> - **Effacer le compte de test.** [H] Votre Gmail redevient libre. [S] Votre Gmail redevient libre, s'il était bien lié à ce compte. Votre cercle passe de trois à deux membres. Votre père verra ce compte disparaître, sans message. Dès le 18h suivant, les devinettes s'arrêtent, jusqu'à l'arrivée d'un troisième proche. Si votre père a déjà deviné depuis 18h, il perd les points gagnés sur ce compte. C'est définitif, et vous aviez choisi de garder ce compte.
>
> Nous vous recommandons un autre compte Google : la vidéo ne touche alors pas à votre cercle.
>
> C'est votre décision. Dites-nous quand vous avez lu : nous vous poserons la question.

*Pour l'équipe : ne garder que les lignes [H] ou que les lignes [S], et retirer les marques. Renvois, hors de l'envoi : D-193 point 5 bis ; D-194 ; D-111 ; D-102 point 3 ; règle 5 de `docs/produit.md` ; `effacer.texte` de `jeu/public/textes/reglages.js` ; D-082.*

## QCM 1 (après « J'ai lu »)

- **En-tête** : « Gmail vidéo »
- **Question** : [H] « Votre Gmail habituel est lié au compte de test. Que faire pour la vidéo de demain ? » [S] « Votre Gmail habituel est peut-être lié au compte de test. Que faire pour la vidéo de demain ? »
- **« Nouveau compte Google (Recommandé) »** : [H] « Votre cercle reste à trois. 10 minutes ce soir sur le PC, gratuit. » [S] « Marche dans tous les cas ; votre cercle reste à trois. 10 minutes ce soir, gratuit. »
- **« Effacer le compte de test »** : [H] « Votre Gmail redevient libre, mais le cercle passe à deux, sans devinettes, et c'est définitif. » [S] « Votre Gmail redevient libre s'il était lié, mais le cercle passe à deux, sans devinettes, et c'est définitif, même si ce compte n'était pas en cause. »

## Morceau A (ce soir, après le choix « Nouveau compte Google »)

> **Un compte Google pour la vidéo** (10 minutes, sur votre PC personnel)
>
> Ce compte Google ne sert qu'au film de demain. Ne nous écrivez jamais son adresse ni son mot de passe. Ne faites pas ces gestes entre 17h30 et 18h30.
>
> 1. Dans Chrome, ouvrez une fenêtre de navigation privée : appuyez en même temps sur Ctrl, Maj et N. Votre Gmail habituel reste ainsi à l'écart.
> 2. Copiez cette adresse, collez-la dans la barre d'adresse de cette fenêtre, puis appuyez sur Entrée :
>    `https://accounts.google.com/signup`
>    La page « Créer un compte Google » s'ouvre ▲. Google peut poser les questions suivantes dans un autre ordre : suivez le sien.
> 3. Suivez les pages de Google, en cliquant sur **Suivant** à chaque fois ▲. Prénom et nom : les vôtres. Puis votre date de naissance et le genre ▲.
> 4. Google propose des adresses Gmail ▲. Prenez-en une, ou choisissez **Créer votre propre adresse Gmail** ▲.
> 5. Choisissez un mot de passe neuf, que vous n'utilisez nulle part ailleurs, et facile à taper sur l'iPhone.
> 6. Notez l'adresse et le mot de passe sur un papier. Demain, vous les taperez sur l'iPhone, et sur l'iPad si vous le prenez. Gardez ce papier chez vous.
> 7. Si Google demande votre numéro de téléphone ▲, donnez-le. Le code arrive sur votre iPhone : tapez-le chez Google, sur le PC. À nous, jamais. Si Google refuse ce numéro ▲, arrêtez-vous et écrivez-nous seulement : « Google refuse le numéro. »
> 8. Si Google propose d'ajouter une adresse de secours ▲, cliquez sur **Passer** ▲.
> 9. Acceptez les conditions de Google ▲. Votre nouvelle boîte Gmail s'ouvre ▲. Fermez la fenêtre de navigation privée.
>
> Gardez ce compte et ce papier jusqu'à la réponse d'Apple.
>
> Écrivez-nous seulement : « Nouveau Gmail créé. »
>
> ▲ : un mot d'écran que nous n'avons pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans l'adresse ni le mot de passe.

## Les phrases à changer après A (dans `morceaux-mardi-29.md`)

Les noms retenus : « le nouveau Gmail » et « votre Gmail habituel », les mots de la phrase proposée au porteur. « Le compte de la vidéo » reste le nom du compte Elenchos.

1. **6.1, introduction**
   - Ancien texte : « Vous filmez avec un compte de passage, créé avec Google : « le compte de la vidéo ». »
   - Nouveau texte : « Vous filmez avec un compte de passage, créé avec le nouveau Gmail : « le compte de la vidéo ». »

2. **6.1, introduction**
   - Ancien texte : « Vous l'effacerez ce soir, dans Elenchos seulement : votre compte Gmail ne bouge pas. »
   - Nouveau texte : « Vous l'effacerez ce soir, dans Elenchos seulement : chez Google, rien ne bouge. »

3. **6.1, geste 6**
   - Ancien texte : « 6. Ayez sous la main l'adresse et le mot de passe de votre compte Gmail : vous les taperez pour la connexion avec Google. Vous ne connaissez pas ce mot de passe ? Arrêtez-vous avant le geste 7, et prévenez-nous, sans nous l'écrire. »
   - Nouveau texte : « 6. Ayez sous la main le papier du nouveau Gmail : vous taperez son adresse et son mot de passe pour la connexion avec Google. Vous ne retrouvez pas ce papier ? Arrêtez-vous avant le geste 7, et prévenez-nous, sans nous écrire l'adresse ni le mot de passe. »

4. **6.3, geste 2**
   - Ancien texte : « 2. Tapez votre adresse Gmail et votre mot de passe. Si Google demande une confirmation ou un code, donnez-le à Google, sur l'iPhone. À nous, jamais. Puis touchez **Continuer** ▲. »
   - Nouveau texte : « 2. Sur la page de Google, l'iPhone peut proposer votre Gmail habituel au-dessus du clavier : n'y touchez jamais, il vous mènerait au compte de test. S'il s'inscrit dans la case, effacez-le. Tapez vous-même l'adresse et le mot de passe du nouveau Gmail, ceux du papier. Si Google demande une confirmation ou un code, donnez-le à Google, sur l'iPhone. À nous, jamais. Puis touchez **Continuer** ▲. »

5. **7.2, geste 8**
   - Ancien texte : « Touchez **J'ai déjà un compte**, puis **Continuer avec Google**, avec votre Gmail. L'écran doit dire »
   - Nouveau texte : « Touchez **J'ai déjà un compte**, puis **Continuer avec Google**. Sur la page de Google, l'iPhone peut proposer votre Gmail habituel au-dessus du clavier : n'y touchez jamais, il vous mènerait au compte de test. S'il s'inscrit dans la case, effacez-le. Tapez vous-même l'adresse et le mot de passe du nouveau Gmail, ceux du papier. L'écran doit dire »

6. **7.2, « Si ça bloque » (une ligne ajoutée)**
   - Ancien texte : « > - « Tout effacer » n'a pas abouti, Elenchos s'est fermé, ou le geste 8 ouvre « Nomme ton cercle » : le compte existe encore. Rouvrez Elenchos, reprenez au geste 4, puis écrivez-nous. »
   - Nouveau texte : « > - « Tout effacer » n'a pas abouti, Elenchos s'est fermé, ou le geste 8 ouvre « Nomme ton cercle » : le compte existe encore. Rouvrez Elenchos, reprenez au geste 4, puis écrivez-nous. »
   - Ligne ajoutée : « - Le geste 8 montre un cercle, le vôtre, ou une révélation : vous avez pris votre Gmail habituel. Ne touchez ni « Quitter » ni « Tout effacer », et écrivez-nous seulement : « Le geste 8 montre mon cercle. » »

7. **7.3, geste 5**
   - Ancien texte : « 5. Touchez **Continuer avec Google**, avec le même Gmail. Puis jouez Deviner et Répondre. »
   - Nouveau texte : « 5. Touchez **Continuer avec Google**. Sur la page de Google, l'iPad peut proposer votre Gmail habituel au-dessus du clavier : n'y touchez jamais, il vous mènerait au compte de test. S'il s'inscrit dans la case, effacez-le. Tapez vous-même l'adresse et le mot de passe du nouveau Gmail, ceux du papier. Si Google demande une confirmation ou un code, donnez-le à Google, sur l'iPad. À nous, jamais. Puis touchez l'onglet **Le Cercle** : son titre doit afficher « Cercle de démonstration ». Sinon, ne jouez rien, et écrivez-nous seulement : « iPad : ce n'est pas le Cercle de démonstration. » Puis touchez l'onglet **Aujourd'hui**, et jouez Deviner et Répondre. »

8. **Pieds de page ▲ de 6.3, 7.1, 7.2, 7.3 et 7.4** (5 endroits)
   - Ancien texte : « sans le lien, sans votre adresse Gmail, et sans aucune réponse du jeu. »
   - Nouveau texte : « sans le lien, sans aucune adresse Gmail, et sans aucune réponse du jeu. »

9. **Aiguillage des tâches 5 à 9, pour l'équipe**
   - Ancien texte : « - Après un message disant que le mot de passe Gmail est inconnu (morceau 6.1, avant le geste 7) : le porteur est encore dans son compte. Aucun morceau n'est écrit d'avance. Lui proposer, en QCM après un message relu par le circuit, de le retrouver sur son PC, dans le gestionnaire de mots de passe de Google, ou de le changer chez Google : gestes sur son compte, qu'il fait seul (D-102 point 3, D-048), jamais de 17h30 à 18h30. Il ne nous écrit jamais ce mot de passe, et n'envoie aucune capture de ces pages. « Tout est prêt » attend. Si le film ne tient plus avant 17h, le jour de l'envoi redevient son choix (D-163, D-102 point 3). »
   - Nouveau texte : « - Après un message disant que le papier du nouveau Gmail est perdu (morceau 6.1, avant le geste 7) : le porteur est encore dans son compte. Lui renvoyer le morceau A qui a abouti la veille (sur le PC ou sur l'iPhone, `si-le-gmail-est-pris.md`), avant 16h15, jamais de 17h30 à 18h30, avec « au film d'aujourd'hui » et « Tout à l'heure, vous les taperez » à la place de « au film de demain » et « Demain, vous les taperez ». Il ne nous écrit jamais l'adresse ni le mot de passe. « Tout est prêt » attend. Si le film ne tient plus avant 17h, le jour de l'envoi redevient son choix (D-163, D-102 point 3). »
   - Ligne ajoutée : « - Après « Le geste 8 montre mon cercle. » ou « iPad : ce n'est pas le Cercle de démonstration. » : le morceau 6.3 bis de `si-le-gmail-est-pris.md` (« sur votre iPad » pour le second), puis, pour le premier, le geste 8 de 7.2 refait avec le nouveau Gmail ; pour le second, les gestes 2 à 5 de 7.3 refaits (le lien, le parcours, puis Google avec le nouveau Gmail), le geste 4 sauté. « Tout est prêt » attend. »

*Pour l'équipe : ces neuf remplacements s'appliquent d'un coup, une seule fois, par le script de l'orchestrateur (`orch-phrases-A.py`, scratchpad), qui vérifie d'abord que chaque ancien texte est présent le bon nombre de fois. Un second « Nouveau Gmail créé. » ne les relance pas. La proposition au-dessus du clavier n'a pas de ▲ : c'est une possibilité, pas un mot d'écran à trouver.*

## Message 2 et QCM 2 (après « Google refuse le numéro. »)

**Message 2 (seul)**

> **Google refuse le numéro**
>
> Rien n'a bougé dans Elenchos.
> Trois voies restent, toutes gratuites.
>
> - **Réessayer sur l'iPhone**, ce soir, dans Safari. Sur un téléphone, Google ne demandera peut-être pas de numéro. Nous n'en sommes pas sûrs. Comptez 10 minutes.
> - **Effacer le compte de test**, ce soir après 18h30. Votre Gmail habituel sert alors à la vidéo. [S] Cet effacement n'est peut-être pas nécessaire : nous ne savons pas si ce compte porte votre Gmail. C'est définitif : votre cercle passe à deux, et les devinettes s'arrêtent jusqu'à l'arrivée d'un troisième proche. Si vous ne jouez pas avec ce compte, le jeu le mettra en pause après sept textes sans réponse. Les devinettes s'arrêteront alors de toute façon.
> - **Reporter l'envoi à mercredi.** Demain, vous faites les autres tâches ; la vidéo et l'envoi passent à mercredi. Google acceptera peut-être le numéro d'ici là, sans garantie. Mercredi est le dernier jour sûr : après, les textes d'avance risquent de ne plus suffire.
>
> Nous vous recommandons l'iPhone : 10 minutes, et rien ne change dans votre cercle.
> S'il échoue, nous vous reposerons la question, entre les deux autres voies.
>
> C'est votre décision. Dites-nous quand vous avez lu : nous vous poserons la question.

*Pour l'équipe : la ligne [S] ne part qu'après « Android : je ne sais pas. », et la marque se retire. Renvois, hors de l'envoi : D-111 points 1 et 3 ; règle 5 de `docs/produit.md` (« aucun des sept derniers textes ») ; D-182 point 1 ; D-102 point 3 ; D-082.*

**QCM 2 (après « J'ai lu »)**

- **En-tête** : « Gmail vidéo »
- **Question** : « Google refuse votre numéro. Que faire pour la vidéo de demain ? »
- **« Réessayer sur l'iPhone (Recommandé) »** : « 10 minutes ce soir, rien ne change dans votre cercle ; ça peut échouer. »
- **« Effacer le compte de test »** : « Votre Gmail habituel sert à la vidéo, sans dépendre de Google ; mais c'est définitif, et votre cercle passe à deux. »
- **« Reporter à mercredi »** : « Votre cercle reste à trois ; mais Google peut refuser encore, et mercredi est le dernier jour sûr. »

Après « Effacer le compte de test » : le morceau B. Après « Reporter à mercredi » : le même déroulé que le report de « Si le lien ouvre Safari » (`morceaux-mardi-29.md`), sans réinstallation ; le morceau A est retenté mercredi matin, sur le PC.

**Morceau A sur l'iPhone (après « Réessayer sur l'iPhone »)**

> **Un compte Google pour la vidéo, sur l'iPhone** (10 minutes, sur votre iPhone)
>
> Ce compte Google ne sert qu'au film de demain. Ne nous écrivez jamais son adresse ni son mot de passe. Ne faites pas ces gestes entre 17h30 et 18h30.
>
> 1. Sur l'iPhone, ouvrez **Safari**. Touchez le bouton des onglets ▲, puis **Privée** ▲, puis **+** ▲.
> 2. Touchez la barre d'adresse, tapez exactement `accounts.google.com/signup`, puis touchez **Aller** ▲. Avant de continuer, lisez la barre d'adresse : elle doit afficher `accounts.google.com`. Sinon, fermez l'onglet et recommencez. La page « Créer un compte Google » s'ouvre ▲. Google peut poser les questions suivantes dans un autre ordre : suivez le sien.
> 3. Suivez les pages de Google, en touchant **Suivant** à chaque fois ▲. Prénom et nom : les vôtres. Puis votre date de naissance et le genre ▲.
> 4. Google propose des adresses Gmail ▲. Prenez-en une, ou choisissez **Créer votre propre adresse Gmail** ▲.
> 5. Choisissez un mot de passe neuf, que vous n'utilisez nulle part ailleurs, et facile à taper sur l'iPhone. Si l'iPhone propose un mot de passe fort ▲, refusez-le, et tapez le vôtre.
> 6. Notez l'adresse et le mot de passe sur un papier. Demain, vous les taperez sur l'iPhone, et sur l'iPad si vous le prenez. Gardez ce papier chez vous.
> 7. Si Google demande votre numéro de téléphone ▲, donnez-le. Le code arrive sur cet iPhone : tapez-le chez Google. À nous, jamais. Si Google refuse encore ce numéro ▲, arrêtez-vous et écrivez-nous seulement : « Google refuse encore le numéro. »
> 8. Si l'iPhone propose d'enregistrer le mot de passe, touchez **Pas maintenant** ▲. Si Google propose d'ajouter une adresse de secours ▲, touchez **Passer** ▲.
> 9. Acceptez les conditions de Google ▲. Votre nouvelle boîte Gmail s'ouvre ▲. Fermez l'onglet privé.
>
> Gardez ce compte et ce papier jusqu'à la réponse d'Apple.
>
> Écrivez-nous seulement : « Nouveau Gmail créé. »
>
> ▲ : un mot d'écran que nous n'avons pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans l'adresse ni le mot de passe.

*Pour l'équipe : l'adresse se tape ici, par exception à la pratique du copier-coller (D-194 point 4) : le porteur lit nos messages sur son PC. Elle est publique et ne porte aucun secret. Une faute de frappe mène le plus souvent à une page d'erreur ; le geste 2 fait lire la barre d'adresse.*

**Message 3 (seul, après « Google refuse encore le numéro. »)**

> **Google refuse encore le numéro**
>
> Rien n'a bougé dans Elenchos.
> Deux voies restent.
>
> - **Effacer le compte de test**, ce soir après 18h30. Votre Gmail habituel sert alors à la vidéo, demain. [S] Cet effacement n'est peut-être pas nécessaire : nous ne savons pas si ce compte porte votre Gmail. C'est définitif : votre cercle passe à deux, et les devinettes s'arrêtent jusqu'à l'arrivée d'un troisième proche.
> - **Reporter l'envoi à mercredi.** Google acceptera peut-être le numéro d'ici là, sans garantie. Mercredi est le dernier jour sûr.
>
> Nous vous recommandons d'effacer le compte de test : votre Gmail habituel sert alors à la vidéo, demain, sans dépendre de Google. Le report ne lève pas l'obstacle.
>
> C'est votre décision. Dites-nous quand vous avez lu : nous vous poserons la question.

*Pour l'équipe : la ligne [S] ne part qu'après « Android : je ne sais pas. », et la marque se retire. Renvois, hors de l'envoi : D-111 points 1 et 3 ; D-182 point 1 ; D-102 point 3 ; D-082.*

**QCM 3 (après « J'ai lu »)**

- **En-tête** : « Gmail vidéo »
- **Question** : « Google refuse encore votre numéro. Que faire pour la vidéo de demain ? »
- **« Effacer le compte de test (Recommandé) »** : « Votre Gmail habituel sert à la vidéo, demain, sans dépendre de Google ; c'est définitif, et votre cercle passe à deux. »
- **« Reporter à mercredi »** : « Votre cercle reste à trois ; mais Google peut refuser encore, et mercredi est le dernier jour sûr. »

## Morceau B (après le choix « Effacer le compte de test » ; ce soir après 18h30, ou demain matin avant 6.1)

> **Effacer le compte de test** (5 minutes, sur le téléphone Android, puis sur votre iPhone)
>
> Ce compte quitte votre cercle pour de bon. Votre père et vous restez à deux. Dès le 18h suivant, les devinettes s'arrêtent, jusqu'à l'arrivée d'un troisième proche. Votre Gmail habituel redevient libre pour la vidéo.
>
> Ne faites pas ces gestes entre 17h30 et 18h30.
>
> 1. Sur le téléphone Android, ouvrez Elenchos, par son icône ou dans Chrome. Puis **Moi** › **⚙ Réglages**, en haut à droite.
> 2. Lisez la ligne « Pseudo » : ce doit être le pseudo du compte de test, ni le vôtre ni celui de votre père. « Connexion » doit dire Google. Sinon, arrêtez-vous, et écrivez-nous seulement : « Ce n'est pas le compte de test. »
> 3. Ne touchez pas « Quitter ». Tout en bas, touchez **Tout effacer**.
> 4. L'écran « Tout effacer ? » s'ouvre. Il dit que « ton visage » disparaît de « tes cercles » : c'est le compte de test qui disparaît, c'est normal. S'il parle d'Apple, touchez **Annuler**, et écrivez-nous. Sinon, touchez **Tout effacer**. C'est définitif.
> 5. L'écran dit « C'est effacé. ». Une phrase sur les connexions de Google peut suivre : rien à faire. Touchez **Fermer**.
> 6. La preuve. Elenchos est revenu à l'accueil. Touchez **J'ai déjà un compte**, puis **Continuer avec Google**, avec votre Gmail habituel ▲. L'écran doit dire « Aucun compte Elenchos n'est lié à ce compte Google. ». Ne touchez pas « Créer mon cercle ». S'il montre un cercle, ne touchez à rien, et écrivez-nous seulement : « Mon Gmail mène encore à un compte. »
> 7. Sur votre iPhone, ouvrez **Le Cercle** : vous devez y voir votre père et vous, personne d'autre. Sinon, écrivez-nous.
> 8. Prévenez votre père, par exemple : « J'ai retiré mon compte de test. Nous sommes deux, les devinettes reviendront avec un troisième proche. »
>
> Écrivez-nous seulement : « Compte de test effacé. Gmail libre. Le Cercle : mon père et moi. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans l'adresse ni le mot de passe.

## Morceau 6.3 bis (demain, après « Ce n'est pas le Cercle de démonstration. », « Le geste 8 montre mon cercle. » ou « iPad : ce n'est pas le Cercle de démonstration. »)

> **Sortir du compte où vous êtes entré** (3 minutes, sur votre iPhone)
>
> Vous êtes peut-être entré dans un autre compte Elenchos, votre compte de test par exemple. Vous n'y avez rien joué, et votre père ne voit rien. Ne jouez rien ici.
>
> 1. Ne touchez pas l'onglet **Aujourd'hui**. Avant les onglets, un ou plusieurs écrans peuvent s'ouvrir, sans onglets en bas. Pour chacun, un seul geste :
>    - un bouton « J'ai 15 ans ou plus, j'accepte » : touchez **Non merci**, puis **Réglages ›**. Ne touchez pas « Tout effacer », juste au-dessus. S'il n'y a pas de ligne « Réglages › », ne touchez à rien, et écrivez-nous. Sinon, vous êtes dans les Réglages : sautez le début du geste 2, et lisez la ligne « Pseudo ».
>    - une croix **×** en haut à droite : touchez la croix, rien d'autre.
>    - « Elenchos s'arrête le … » : touchez **Compris**. Ne touchez pas « Tout effacer dès maintenant ».
>    - un visage et **Continuer** en bas : touchez **Continuer**. Le Cercle s'ouvre : ne touchez à rien dans cette page.
>    - « Et … ? Sa réponse ? » : ne touchez à rien, et écrivez-nous seulement : « Écran : Sa réponse ? »
>    - tout autre écran sans onglets : ne touchez à rien, et écrivez-nous son titre.
>
>    Quand les onglets sont en bas, touchez **Moi**.
> 2. Touchez **⚙ Réglages**, en haut à droite. Lisez la ligne « Pseudo », sans rien toucher.
> 3. Si « Pseudo » montre le pseudo du compte de test : sur la ligne « Connexion : Google », touchez **Me déconnecter**, à droite. « Quitter » est juste en dessous : n'y touchez pas, ni à « Tout effacer ». Le nouvel écran doit dire « Te déconnecter ? » : alors seulement, touchez **Me déconnecter**. S'il dit autre chose, touchez **Annuler**, et écrivez-nous.
> 4. Si « Pseudo » montre autre chose, le pseudo de la vidéo ou le vôtre par exemple, ou si « Connexion » dit Apple : ne touchez à rien, et écrivez-nous seulement : « Réglages : autre pseudo. »
>
> Après le geste 3, écrivez-nous seulement : « Déconnecté du compte de test. »

*Pour l'équipe. Venu de 6.3 : après « Déconnecté du compte de test. », avant 16h30 : « Refaites le morceau 6.2 depuis le geste 1, avec le même lien et le même pseudo. Puis le morceau 6.3, avec le nouveau Gmail. » (sans « avec le nouveau Gmail » si A n'a pas été choisi : Back-end lit alors d'abord le cas) Le lien du relecteur sert plusieurs fois ; chaque ouverture fait naître un cercle de démonstration neuf ; l'ancien s'est rangé seul (Back-end). Après 16h30 : la question du report (« Si le lien ouvre Safari », même message, première phrase adaptée). Après « Réglages : autre pseudo. » ou « Écran : Sa réponse ? » : Back-end lit le cas avant tout autre geste. Le geste 1 vient de Front-end (`rapports/ecran-par-dessus-frontend.md`) : la carte d'accord ferme l'onglet Moi, d'où le passage direct aux Réglages ; une révélation qui s'affiche est notée vue pour le compte de test, avant tout geste. La carte affichée coupe aussi le message de 18h du compte de test jusqu'à son accord ; « Continuer » efface ses annonces d'arrivée (Front-end). Relu par le Vérificateur (`rapports/morceau-6-3-bis-verificateur.md`, OK avec corrections mineures, appliquées). Le message de 18h du compte de test ne va plus sur l'iPhone après « Me déconnecter » (Back-end). Venu de 7.2 ou de 7.3 : la suite est dans l'aiguillage des tâches 5 à 9 de `morceaux-mardi-29.md` (après les remplacements de A).*
