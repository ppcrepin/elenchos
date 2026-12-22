<!-- Rapport d'UX (un proche sur Android), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Un proche sur Android (UX)

## Piste A : du lien WhatsApp à la première révélation

| # | Ce qu'il voit | Ce qu'il touche | Le point qui coince, et la parade |
|---|---|---|---|
| 1 | Votre message et l'aperçu du lien | le lien | Aujourd'hui, l'aperçu dit « sur iPhone ». Il lit « pas pour moi » avant même d'ouvrir. Il faut retirer ces deux mots. |
| 2 | Chrome, ouvert directement sur le premier texte | sa position | Ni boutique, ni compte : c'est le parcours validé à l'origine. Il est plus court que sur iPhone, où il faut installer, revenir, puis retoucher le lien. |
| 3 | La carte d'accord, « Et [votre pseudo] ? » trois fois, le bilan | ses réponses | Rien ne change. |
| 4 | Le pseudo, puis « Continuer avec Google », seul bouton | Google | La connexion Apple n'existe que dans l'application. L'e-mail viendra plus tard. Son compte Google est déjà sur le téléphone : un toucher suffit. |
| 5 | Le cercle, puis le texte du jour | ses réponses | Rien ne change. |
| 6 | Le compte à rebours et le bloc « Le message de 18h » | « Recevoir le message de 18h » | La fenêtre de Chrome affiche l'adresse du site. L'adresse technique de Scalingo peut l'inquiéter : il faut le domaine avant d'inviter le père. |
| 7 | À 18h, la notification | la notification | Elle ouvre la révélation dans Chrome. Le message part dès le premier soir, même s'il n'a encore rien à découvrir. Sa première vraie révélation tombe ce soir-là s'il a deviné une manche en arrivant, sinon un ou deux soirs plus tard. |
| 8 | À la fin de cette révélation : « Pour revenir demain en un toucher, ajoute Elenchos à ton écran d'accueil. » | « Ajouter » | La fenêtre de Chrome s'ouvre, puis l'icône s'ouvre comme une application. |

**Quand proposer l'icône.** Sur Android, le message de Chrome n'a pas besoin de l'icône. Sur iPhone, si. L'ordre s'inverse donc : l'accord d'abord, l'icône ensuite.
- **(Recommandé) Une fois, à la fin de la première révélation de 18h.** Il vient de voir ce que vaut le rendez-vous, et l'icône lui sert dès le lendemain.
- **Juste après l'accord.** Deux demandes d'affilée : la seconde est refusée par lassitude.
- **Laisser Chrome la proposer seul.** Son bandeau peut tomber sur le premier texte, avant que le jeu ait montré quoi que ce soit.

Une exception : s'il refuse le message, l'icône est proposée tout de suite, au compte à rebours. C'est alors son seul chemin de retour. Dans tous les cas, le jeu retient le bandeau que Chrome afficherait de lui-même.

**Quand demander l'accord pour le message.** Au même moment que sur iPhone : au compte à rebours, après la révélation du défi, après un toucher. Chrome peut réduire sa fenêtre à une petite icône dans la barre d'adresse. Si rien n'est donné ni refusé au bout de quelques secondes, une ligne apparaît : « Rien ne s'est affiché ? Touche l'icône à gauche de l'adresse, puis Notifications. »

**Si le message ne vient pas.** Il perd le moment partagé, pas ses points. La révélation reste ouverte jusqu'au 18h suivant, et il a 24 heures pour répondre.

Il a trois chemins pour revenir :
- l'icône ;
- le lien d'invitation, qu'il retouchera d'instinct dans WhatsApp : il doit rouvrir son jeu, pas afficher une erreur ;
- la conversation de famille.

Le jeu ne relance jamais. À sa prochaine ouverture seulement, il voit une ligne, une fois : « Le message de 18h n'est pas arrivé hier. Voici comment le réparer. » Les Réglages montrent l'état réel (« Chrome bloque les messages d'Elenchos ») et le chemin pour le changer.

## Les mots qui changent

Aujourd'hui, sur Android, le lien affiche : « Elenchos se joue seulement sur iPhone ou iPad. Tu en as un ? Ouvre ce lien dessus. Sinon, tu ne peux pas jouer. Tu peux le dire à qui t'a envoyé ce lien. »
- Ces phrases sont dans `/home/user/elenchos/jeu/public/textes/pages.js`, bloc `horsIphone`.
- C'est `/home/user/elenchos/jeu/pages/invitation.js` qui choisit ce bloc.

Ce qui change :
- **Aperçu du lien et page publique** : « Un jeu entre proches, sur iPhone : … » devient « Un jeu entre proches : … ».
- **Page de refus** : elle disparaît sur Android. Pour l'ordinateur : « Elenchos se joue sur un téléphone. Ouvre ce lien sur le tien. »
- **Écran Inviter** : la ligne « Elenchos se joue sur iPhone ou iPad : invite des proches qui en ont un. » est supprimée (`/home/user/elenchos/jeu/public/textes/cercles.js`).
- **Bloc du message** : « Ton iPhone va te demander ton accord. » devient « Ton téléphone va te demander ton accord. ». La même phrase vaut pour les deux. Après un refus, sur Android : « Pour changer d'avis : dans Chrome, touche l'icône à gauche de l'adresse, puis Notifications. » (`/home/user/elenchos/jeu/public/textes/repondre.js`).
- **Réglages et compte** : « Sur cet iPhone » devient « Sur ce téléphone ». « Supprimer l'application de ton iPhone » devient « retirer l'icône de ton écran d'accueil » (`/home/user/elenchos/jeu/public/textes/reglages.js`, `/home/user/elenchos/jeu/public/textes/compte.js`).
- **« Qui, durée, droits »** nomme Apple, l'App Store et l'iPhone. Or, sur Android, le message passe par Google. Juridique doit réécrire ce texte.
- **Dans le cercle**, rien ne montre jamais qui joue sur quel téléphone.

## Piste C : participer en attendant

- **C'est honnête** si vous le lui dites de vive voix, sans promettre de date. Ne lui envoyez pas le lien : lire « tu ne peux pas jouer » sur une page est la pire façon de l'apprendre.
- **Ce qui a de la valeur** : un iPad à la maison. Il y joue au jeu entier par TestFlight, message de 18h compris. Je ne sais pas s'il en a un. Une tablette partagée exposerait aussi ses réponses.
- **Ce qui ne se fait pas** : lui montrer votre révélation, car les réponses des autres sortiraient du cercle. Ou répondre pour lui sur votre compte : vous verriez ses réponses, et l'accord ne serait pas le sien.
- **Franchement** : sans iPad, la piste C le tient au courant, mais ne le fait pas jouer.

## Ce qu'il perd par rapport à l'iPhone (piste A)

- **Il perd** la connexion Apple, sans importance pour lui. Son message est un peu moins sûr : il dépend des réglages de Chrome et de l'économie de batterie.
- **Il gagne** une entrée plus courte. Il reçoit aussi les corrections sans attendre la relecture d'Apple.
- **Est-il mis à part ?** Pas dans le jeu, à deux conditions :
  - rien dans le cercle ne montre son appareil ;
  - l'écran est aussi soigné dans Chrome que sur iPhone. L'interface a été faite pour le moteur de Safari : polices, clavier et grands caractères sont à revoir dans Chrome.
- **Un seul effet visible possible** : un message qui arrive mal peut lui faire oublier un jour, et donc perdre Le Fidèle, le titre de ceux qui ont répondu les sept jours.

## Décisions antérieures touchées

- La piste A renverse D-054 point 3 et le « non » de D-083 point 2. La piste C ne touche aucune décision.
- D-005 : la notification du navigateur sur Android, retirée par D-054, revient. Ses deux conditions tiennent. L'ordre « icône puis accord » (`produit.md` §5, `onboarding.md` étape 6) devient « accord puis icône » sur Android.
- `onboarding.md` : l'étape 1 et la section « Sur un autre appareil qu'un iPhone ».
- `produit.md` : §1, §5 (page de refus) et §7 (« Aucune version pour Android n'est prévue »).
- D-043 point 3 et `produit.md` §6 : l'acheminement du message passe aussi par Google.
- Le domaine (D-060 point 2, D-083 point 3) devient un préalable à la piste A. L'adresse s'affiche au moment de l'accord, et en changer ensuite fait perdre l'abonnement et l'icône (D-057 point 2).
- Web ou application (§11.1) : signalé, non tranché.

## Limites et doutes

- **Faits non vérifiés.** Les faits sur Android viennent de ma mémoire. Je n'ai eu ni téléphone, ni source extérieure. Sont concernés :
  - le message de Chrome qui arrive sans icône ;
  - la fenêtre d'accord réduite à une petite icône ;
  - sur Android 13 et plus, une seconde fenêtre d'Android, qui demande l'accord pour Chrome lui-même ;
  - le bandeau d'installation de Chrome, que le jeu peut retenir.
- **Le navigateur.** Je ne sais pas si WhatsApp ouvre bien Chrome. Sur un Samsung, le navigateur par défaut est souvent Samsung Internet : le parcours serait à vérifier là aussi.
- **La perte du message.** Le message est gardé 30 minutes par le service d'envoi. Il peut se perdre si le téléphone est en veille. C'est à voir par Back-end.
- **Non vérifié dans le code** : ce que montre un lien d'invitation déjà utilisé quand son propre joueur le rouvre.
- **Pas de chiffres.** Avec un seul joueur, aucun chiffre ne dit rien. À tester avec le père lui-même, pendant trois soirs :
  - la fenêtre d'accord est-elle apparue ?
  - le message est-il arrivé à 18h ?
  - a-t-il retrouvé le jeu le lendemain sans aide ?
  - l'écran tient-il en grands caractères ?
