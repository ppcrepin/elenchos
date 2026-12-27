# Étape 3 : demander à Apple de relire la version d'essai pour les proches

> **Depuis D-098 (23 décembre 2026), seule la partie 1 du message sert : le lien du relecteur, désormais dans `sortie/lien-relecteur-seul.md`.** Dans le message (section 1 de ce fichier), les parties 2 à 4 (informations de test, groupe « Proches » et demande de relecture, attente) ne servent plus : les proches sur iPhone installent Elenchos depuis l'App Store, à la sortie, et personne d'autre que le porteur n'utilise TestFlight. Restent valables, comme sources : dans ce fichier, la section 4 (le prix des commandes) et la section 2 (les notes pour Apple, texte C), base des notes de l'App Store. Le reste est gardé tel quel, pour mémoire (D-098).
>
> **Depuis le 23 décembre au soir** : D-078 est ratifié en entier, et la page « si les données fuient » est remise, sa question répondue (D-101 point 1). L'essai de la coupure à la main ne se fera pas : sa condition, avant l'envoi à l'App Store et avant la première invitation du père, est suspendue, pas levée, et sera remplacée par ce que le porteur choisira (D-101 point 2). La vidéo se filme sans effacer le compte du porteur : variante retenue par délégation (D-102 point 1 ; `rapports/pere-plus-tot-video-sans-effacer.md`). Les passages qui en parlent sont annotés ou corrigés : renvois du message, partie 7 point 5, limite 7, « Décisions touchées ».

*23 décembre 2026. UX et Juridique, sur le brief de l'orchestrateur. Étape 3 de `docs/etape-6/prochaines-etapes-famille.md`. Reprend les gestes 1 à 8 du brouillon `sortie/testflight-proches-gestes.md` (5.6), avec les mots d'Apple vérifiés ce jour, et le lien du relecteur du pas-à-pas App Store, partie 2. Les notes pour Apple sont celles de `sortie/juridique.md`, partie 5, corrigées pour l'état du jour. Relu sur le modèle de relecture (D-071, D-088) par Cohérence (`rapports/etape3-relecture-apple-coherence.md`, compatible avec réserves, 13 constats) puis par le Vérificateur (`rapports/etape3-relecture-apple-verificateur.md`, OK avec corrections mineures, 11 corrections) ; tout est appliqué le même jour. Rien n'est parti au porteur.*

*Pages d'Apple lues ce jour (liste en fin de fichier) : « Invite external testers », « Provide test information », « View tester feedback », « App build statuses », « TestFlight overview », « App Review information ». L'adresse attendue pour « Submit a build for beta review » répond « page introuvable » : la demande de relecture est décrite dans « Invite external testers ». Les pages de Scalingo (prix, conteneurs « one-off », essai gratuit, outil pour Windows) sont lues à la source le 23 décembre 2026 (partie 4).*

*Le signe ▲ marque un mot d'écran que personne n'a pu vérifier ce jour (Apple, Windows, l'outil de Scalingo). Les mots sans ▲ viennent des pages d'Apple lues ce jour, ou du code d'Elenchos (version f383ba0, celle de la dernière fabrication, D-096).*

---

## 1. Le message au porteur

> **Étape 3 : demander à Apple de relire Elenchos pour vos proches**
>
> **Pourquoi votre proche n'a pas pu installer Elenchos.** Elenchos n'est pas encore sur l'App Store. Vos proches ne peuvent donc l'installer que par TestFlight. Or Apple n'ouvre TestFlight à une personne extérieure à votre compte qu'après avoir relu le jeu. Cette étape demande cette relecture.
>
> **Votre proche, en attendant.** Dites-lui d'attendre. Le moment venu, vous lui enverrez un lien TestFlight, puis, s'il le faut, une nouvelle invitation Elenchos.
>
> **Ce que vous faites, sur votre PC : environ 35 minutes, d'une traite.**
> - Avant de commencer : 3 minutes.
> - Partie 1, le lien du relecteur : 15 minutes.
> - Partie 2, les informations de test : 10 minutes.
> - Partie 3, la demande de relecture : 6 minutes.
>
> Ensuite, vous attendez la réponse d'Apple.
>
> **Deux mots.**
> - **Le relecteur** est la personne d'Apple qui essaie le jeu.
> - **Le lien du relecteur** lui ouvre un cercle de démonstration. Ses membres et leurs réponses sont inventés. Le relecteur n'entre donc jamais dans votre cercle.
>
> **Ce que ça coûte.** Le lien se fabrique par une commande chez Scalingo. Elle fait tourner une copie du serveur pendant environ une minute. Pendant l'essai gratuit de Scalingo, c'est 0 €. Après l'essai, ce serait moins d'un centime : environ 0,0004 € la minute. Ce prix est calculé d'après la page des tarifs de Scalingo, lue aujourd'hui. Si une facture disait autre chose, écrivez-le-moi. Deux commandes du même genre viendront après la sortie sur l'App Store : l'une efface les comptes des relecteurs, l'autre retire le lien. Même prix. Tout le reste est gratuit.
>
> **Le signe ▲** marque un mot d'écran que je n'ai pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-moi ce que vous voyez.
>
> **Ce que vous ne m'envoyez jamais**
> - Le lien du relecteur, ni une capture où il se voit : la fenêtre PowerShell, l'onglet **Activity** de Scalingo, les notes pour Apple.
> - Vos mots de passe, vos codes à six chiffres, vos codes de secours.
> - Les clés du serveur, votre fichier texte des clés, ni une capture de l'onglet **Environment** de Scalingo.
> - Votre numéro de téléphone.
> - Une capture d'Elenchos qui montre une réponse, la vôtre ou celle d'un proche. Je suis une IA, et le jeu promet qu'aucune réponse ne va à une IA.
>
> Vous pouvez m'envoyer les phrases prévues dans ce guide, et les mots d'un message d'erreur.
>
> ---
>
> **Avant de commencer (3 minutes)**
>
> - **La connexion avec Google marche sur votre iPhone.** C'est fait : vous l'avez vérifié aujourd'hui.
> - **La page de confidentialité s'affiche.** Sur votre PC, ouvrez `https://elenchos.osc-fr1.scalingo.io/confidentialite`. Vous devez y voir votre nom et votre adresse de contact. Si elle dit « Service indisponible. », arrêtez-vous et écrivez-le-moi.
>
> Si votre application porte un autre nom que « elenchos » chez Scalingo, remplacez ce mot partout dans ce guide.
>
> À avoir sous la main : votre PC, votre iPhone, votre mot de passe de Scalingo, votre application de codes, votre adresse de contact (celle du jeu, posée chez Scalingo) et votre numéro de portable.
>
> ---
>
> **Partie 1. Le lien du relecteur (15 minutes, une seule fois)**
>
> *Installer l'outil de Scalingo (10 minutes)*
>
> 1. Dans votre navigateur, ouvrez `https://cli-dl.scalingo.com/release/scalingo_latest_windows_amd64.zip`. Un fichier se télécharge : c'est l'outil de Scalingo pour Windows.
> 2. Ouvrez votre dossier **Téléchargements**. Faites un clic droit sur ce fichier, puis **Extraire tout…** ▲, puis **Extraire** ▲.
> 3. Ouvrez le dossier qui vient d'apparaître, puis les dossiers qu'il contient, jusqu'à voir le fichier `scalingo.exe`. Windows l'affiche peut-être sans « .exe » ▲.
> 4. Dans cette fenêtre, cliquez dans la barre d'adresse, tout en haut, là où s'affiche le chemin du dossier. Tapez `powershell`, puis appuyez sur Entrée. Une fenêtre de commandes s'ouvre ▲ : c'est PowerShell, un outil de Windows.
> 5. Tapez `.\scalingo.exe --version`, puis Entrée. Une ligne avec un numéro de version doit s'afficher ▲. Si Windows demande une confirmation ▲, acceptez : c'est bien l'outil téléchargé au geste 1.
>
> Pour coller une ligne de ce guide dans PowerShell : copiez-la ici, puis faites un clic droit dans la fenêtre, ou Ctrl+V ▲.
>
> *Se connecter à Scalingo (2 minutes)*
>
> 6. Tapez `.\scalingo.exe login --password-only`, puis Entrée. L'outil pose trois questions ▲ :
>    - « Username or email: » : tapez l'adresse e-mail de votre compte Scalingo, puis Entrée ;
>    - « Password: » : tapez ou collez votre mot de passe de Scalingo, puis Entrée. Rien ne s'affiche pendant ce temps : c'est normal ;
>    - « OTP: » : tapez le code à six chiffres de votre application de codes, puis Entrée.
>
>    Vous devez lire « Hello », suivi de votre nom ▲. Vous êtes connecté.
>
> *Fabriquer le lien (1 minute)*
>
> 7. Seulement après votre accord sur le prix. Tapez cette ligne, guillemets compris, puis Entrée :
>    ```
>    .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts"
>    ```
>    Quelques lignes de Scalingo défilent ▲. Au bout d'une minute environ, vous devez lire :
>    « Le lien de relecture, valable 30 jours, pour la personne d’Apple qui relit le jeu : »
>    Le lien est sur la ligne suivante. Il commence par `https://elenchos.osc-fr1.scalingo.io/invitation#lien=`, suivi de 43 signes : lettres, chiffres, parfois un tiret ou un tiret bas. Prenez-les tous, jusqu'au dernier. Le lien ne s'affiche qu'une fois.
> 8. Sélectionnez le lien en entier avec la souris : il peut déborder sur deux lignes de la fenêtre. Puis Ctrl+C ▲.
> 9. Dans votre messagerie, écrivez un e-mail à vous-même, avec pour objet « Elenchos : lien du relecteur ». Collez-y le lien. Regardez-le avant d'envoyer : il doit tenir d'un seul tenant, sans espace ni retour à la ligne, et commencer par `https://`. S'il est coupé en deux, effacez la coupure. Puis envoyez. Gardez cet e-mail un mois : le même lien servira pour la vidéo que vous tournerez plus tard pour Apple, puis pour l'App Store.
> 10. Revenez dans PowerShell. Tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.
>
> **Ne touchez pas ce lien sur votre iPhone.** Votre compte y est ouvert. Or le lien ne s'ouvre qu'à quelqu'un qui n'a pas de compte : l'écran vous dirait qu'il ne marche pas. Le guide de la vidéo vous dira quand vous en servir.
>
> *Si ça bloque*
> - **Le geste 7 reste figé plus de trois minutes, ou finit par « timeout » ▲.** Votre réseau bloque peut-être la connexion. Fermez PowerShell, passez sur le partage de connexion de votre iPhone, puis refaites les gestes 4 à 10.
> - **La commande se termine sans rien afficher, ou le lien ne commence pas par `https://elenchos.osc-fr1.scalingo.io/`.** Ne vous en servez pas, et écrivez-le-moi.
> - **Mot de passe ou code refusé.** Refaites le geste 6.
> - **Le geste 7 dit que l'application est introuvable ▲.** Vérifiez son nom sur le tableau de bord de Scalingo, et mettez-le à la place de `elenchos` dans la ligne du geste 7.
> - **« L’outil n’a pas pu faire ce geste. »**, ou une phrase qui commence par « Il manque la base ». Arrêtez-vous, et recopiez-moi ces mots.
> - **Le lien s'est perdu.** Scalingo garde une copie de ce que la commande a affiché, dans l'onglet **Activity** de votre application. Sinon, refaites les gestes 4 à 10 : un nouveau lien est créé, par une commande de plus, au même prix.
> - **Autre chose.** Recopiez-moi les mots de la fenêtre, sans mot de passe, ni code, ni lien.
>
> ---
>
> **Partie 2. Les informations de test (10 minutes, une seule fois)**
>
> 11. Ouvrez `https://appstoreconnect.apple.com` et connectez-vous. Cliquez sur **Apps**, puis sur Elenchos, puis sur l'onglet **TestFlight**.
> 12. Dans la colonne de gauche, sous **Additional**, cliquez sur **Test Information**.
> 13. À droite, si l'écran propose une langue, choisissez **French** ▲.
> 14. Sous **Invitation Experience**, laissez la case **App Information** comme elle est.
> 15. Remplissez :
>     - **Beta App Description** (obligatoire) : collez le texte A, en bas de ce message. Remplacez ses deux « [votre prénom] » par votre prénom ;
>     - **Feedback Email** : votre adresse de contact. Vos proches la verront dans TestFlight, et pourront vous y écrire ;
>     - **Privacy Policy URL** ▲, si ce champ existe : `https://elenchos.osc-fr1.scalingo.io/confidentialite` ;
>     - **Marketing URL** ▲, si ce champ existe : rien.
> 16. Plus bas vient la partie pour la relecture, sans doute **Beta App Review Information** ▲. Seul Apple la voit.
>     - **Le contact** ▲ : votre prénom, votre nom, votre adresse de contact et votre téléphone. Le téléphone s'écrit avec le +, l'indicatif, et sans le 0 du début : `+33 6 12 34 56 78` pour 06 12 34 56 78. Sans le +, Apple refuse le numéro.
>     - **Sign-in required** ▲ : laissez la case décochée. Le relecteur crée son compte lui-même, avec Apple.
>     - **Notes**, ou **Review Notes** ▲ : collez le texte C, en bas de ce message. Remplacez `{REVIEW_LINK}` par le lien de votre e-mail. Remplacez les deux `{contact}` par votre adresse de contact. Il ne doit plus rester aucune accolade `{`.
>     - Une case pour joindre un fichier ▲, si elle existe : laissez-la vide.
>     - Tout autre champ : laissez-le vide, et écrivez-moi son nom.
> 17. Cliquez sur **Save** ▲.
>
> Si vous voulez que je vérifie, envoyez-moi une capture du haut de la page, jusqu'à **Feedback Email**. Jamais du bloc de la relecture : il montre votre téléphone et le lien.
>
> ---
>
> **Partie 3. Le groupe « Proches », puis la demande (6 minutes)**
>
> 18. Sur votre iPhone, ouvrez **TestFlight**, puis touchez **Elenchos**. Notez le numéro de la version installée, de la forme `1.0 (N)` ▲.
> 19. Sur votre PC, dans la colonne de gauche, cliquez sur le bouton **+** à côté de **External Testing**. Nom du groupe : `Proches`. Cliquez sur **Create**.
> 20. Dans le groupe `Proches`, ouvrez l'onglet des réglages ▲. Sous **Tester Feedback**, cliquez sur **Disable**, puis de nouveau sur **Disable** dans la fenêtre qui s'ouvre. Vos proches ne pourront plus envoyer de capture d'écran par TestFlight. Ils pourront toujours vous écrire par e-mail.
> 21. Toujours dans le groupe, cliquez sur **Add Builds**. Dans la fenêtre, choisissez la plateforme iOS ▲ et la version 1.0 ▲. Dans le tableau, choisissez la ligne du numéro noté au geste 18. Cliquez sur **Add**.
>     Prenez bien cette version, même si une nouvelle arrive bientôt. C'est celle que vous avez essayée. Apple relit en entier la première version qu'on lui envoie. Les suivantes peuvent s'en passer.
> 22. La fenêtre **What to Test** s'ouvre. Collez le texte B, en bas de ce message. Si elle montre plusieurs langues ▲, collez-le sous le français. Cochez **Automatically notify testers**.
>
> **Avant de cliquer, un risque à connaître.** D'après l'aide d'Apple, une version refusée ne peut plus servir dans TestFlight, même pour vous. Il faudrait alors en fabriquer une nouvelle, avec votre accord. Je ne sais pas si l'application déjà installée sur votre iPhone continue de s'ouvrir dans ce cas.
>
> 23. Cliquez sur **Submit Review**. Puis écrivez-moi : « Relecture d'Apple demandée. »
>
> ---
>
> **Partie 4. L'attente**
>
> - **Le statut.** Dans l'onglet TestFlight, la version affiche d'abord **Waiting for Review**, puis **In Beta Review**. Apple n'annonce aucun délai, et les fêtes peuvent l'allonger.
> - **Pendant l'attente**, jouez comme d'habitude. Le relecteur joue sur le vrai serveur. Pendant la relecture, vous ne changez rien chez Scalingo de vous-même : seulement quand je vous le demande. Seule exception : une fuite de données, qui se traite à toute heure. Je vous enverrai la page qui l'explique.
> - **Si Apple accepte**, la version affiche **Ready to Test** ou **Testing**. Apple écrit aussi aux administrateurs du compte ▲. Écrivez-moi : « Apple a accepté la version d'essai. » **N'envoyez encore rien à vos proches : il reste deux ou trois choses à faire avant. Je vous enverrai le guide.**
> - **Si Apple refuse**, la version affiche **Rejected**. Dans la colonne de gauche, sous **General**, cliquez sur **App Review**. Recopiez-moi les mots d'Apple, rien d'autre. Ne répondez pas, et ne renvoyez rien : je prépare la suite, et je vous l'écris.
> - **Sans réponse au bout de deux jours** : écrivez-le-moi. Il n'y a rien à faire chez Apple.
>
> ---
>
> **Les textes à copier**
>
> **Texte A, pour « Beta App Description »** (vos proches le liront dans TestFlight) :
> ```text
> Elenchos avant sa sortie prévue sur l'App Store : tu joues pour de vrai avec tes proches, mais des défauts restent possibles. Tes réponses sont gardées comme elles le seront sur l'App Store : « Qui, durée, droits », dans le jeu, vaut pour toi, sauf sur un point. Tu installes Elenchos par TestFlight, l'outil de test d'Apple, et non par l'App Store. Apple montre donc à [votre prénom], pour chaque testeur : la date d'installation, le nombre d'ouvertures, les plantages, le modèle de l'iPhone et sa version d'iOS. Jamais tes réponses. [Votre prénom] ne copie ces chiffres nulle part, et te retire de TestFlight quand tu passes à la version de l'App Store.
> ```
>
> **Texte B, pour « What to Test »** (vos proches le liront aussi) :
> ```text
> Joue comme tu joueras sur l'App Store. Un souci ? Dis-le-moi avec des mots, par e-mail ou par message : jamais de capture qui montre une réponse, la tienne ou celle d'un proche.
> ```
>
> **Texte C, pour les notes au relecteur** (en anglais, la langue du relecteur ; seul Apple le lit) :
> ```text
> What Elenchos is
> Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a member's link. Each day, the app shows one real bill or amendment voted on by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (9:00 am Pacific Time in winter). Over the weeks, the answers also draw each player's portrait on tensions such as security and freedom, without any number. The app is in French and designed for iPhone; on iPad it runs in iPhone compatibility mode.
>
> How to review
> 1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. If it opens Safari instead, touch and hold the link and choose "Open in Elenchos". Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.
> 2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each entry text ends with an immediate reveal, so the core loop can be reviewed at any time.
> 3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed. You then join "Cercle de démonstration": its four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
> 4. Guess the demo members' answers from the previous day and answer today's text. In "Le Cercle", tap a member's face to see their portrait next to yours.
> 5. Weekly titles and rare badges need at least a week of play, temperaments about eight weeks: a new demo circle most likely shows none yet.
> 6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom. To start again, delete the account (step 7) and reopen the link.
> 7. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. It erases the account, answers and guesses at once; it is not a deactivation. With Sign in with Apple, an Apple sheet first asks you to confirm; closing it still erases everything. An attached video shows steps 6 and 7, with a Google account. Review accounts and their demo circles are also erased automatically after 30 days.
>
> Privacy and data
> Political opinions are the substance of the game. They are collected only after an explicit consent card, shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Circle members also see each other's portrait and labels such as "often neutral". The app never links a player to a party or a candidate. Answers are never sold, never used for advertising, never sent to any AI service, and are stored encrypted in France. No ads, no in-app purchases, no tracking. Bill summaries are written with AI help from the official texts and debates; the app says so.
>
> User-written content
> Players write only a nickname and a circle name, visible only to members of the same private circle. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Signaler un problème ("Report a problem"), which opens an e-mail.
>
> Contact: {contact}
> ```
>
> Dites-moi quand vous avez lu : je vous pose alors la question du prix.
>
> *Renvois : `docs/etape-6/sortie/etape3-relecture-apple.md` ; brouillon 5.6 (`sortie/testflight-proches-gestes.md`, gestes 1 à 8) ; pas-à-pas App Store, partie 2 (le lien) et 3 (la vidéo) ; premier pas-à-pas, 5.5 (Google) ; `sortie/juridique.md`, partie 5 ; `sortie/si-les-donnees-fuient.md` ; D-063, D-076 points 3 et 4, D-077 points 2 et 6, D-078 point 1 (ratifié le 23 décembre, D-101), D-083 point 2, D-094 point 2.*

**Note pour l'orchestrateur, au collage.** Le message se colle tel quel, de son titre à ses renvois. Dans le texte A, `[votre prénom]` et `[Votre prénom]` restent : c'est le porteur qui les remplace. Dans le texte C, `{REVIEW_LINK}` et `{contact}` restent aussi : le porteur les remplace au geste 16.

---

## 2. Les notes pour Apple (texte C), état du 23 décembre

*Aligné le 25 décembre 2026, tard le soir, par délégation (D-143) : le texte C du message ci-dessus est désormais la version A des notes du jeu complet, mot pour mot celle de `sortie/juridique.md`, partie 5, la référence, qui donne aussi la version B et leurs conditions. Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon. Le reste de cette partie décrit l'état du 23 décembre : sa taille, son tableau et ses choix ne valent plus pour le texte C.*

À coller dans le champ des notes de la relecture d'essai ▲. Environ 3 300 octets une fois le lien et l'adresse posés (compté sur un lien de 96 signes et une adresse de 28) : sous la limite de 4 000 octets que l'aide d'Apple donne pour les notes de l'App Store (pour celles de TestFlight, non vérifié).

Le texte exact est dans le message, texte C (partie 1). Il n'y en a qu'une copie, pour qu'aucun écart ne s'installe entre deux versions.

**Ce qui change par rapport à `sortie/juridique.md`, partie 5, et pourquoi.**

| Passage | Ici | Raison |
|---|---|---|
| « On iPad it runs in iPhone compatibility mode. » | Retiré. | Aucun vrai iPad n'a été essayé (remarque de Juridique, `rapports/testflight-proches-juridique.md`, 1.3). D-077 point 2 ne change pas : la phrase pourra revenir dans les notes de l'App Store si l'iPad est essayé pendant la vidéo (pas-à-pas App Store, 3.6). |
| « If the link opens Safari instead of the app, touch and hold the link and choose "Open in Elenchos". » | Retiré. | Geste d'iOS cité de mémoire, que personne n'a essayé. Il sera essayé pendant la vidéo (pas-à-pas App Store, 3.3) ; il pourra revenir dans les notes de l'App Store s'il marche. |
| « (Google is also offered) » | Gardé, **sous condition**. | Vrai seulement si 5.5 est faite : sans les deux réglages de Google, le serveur ne propose pas le bouton (`config.ts`, `compte.js`). Le 23 décembre, le porteur a publié l'écran d'accord de Google (« En production »), posé les deux réglages et redémarré le serveur ; la vérification sur l'iPhone a réussi le même jour (« Aucun compte Elenchos n'est lié à ce compte Google »). Si Google cessait de marcher, retirer ces quatre mots et la parenthèse, avec l'espace d'avant. Ne pas demander la relecture avant la fin de 5.5, puisqu'une reprise de 5.5 change des réglages et redémarre le serveur (5.5, « Quand », deuxième réserve). |
| « Abuse can be reported from Moi › Réglages › Signaler un problème… » | Gardé tel quel. | Le lien est construit : `jeu/public/textes/reglages.js`, présent dans f383ba0. |
| « A player creates a circle from the home screen » | Gardé tel quel. | « Créer mon cercle » est branché (`jeu/public/textes/accueil.js`, `POST /api/creer`, présents dans f383ba0), et le porteur a créé son cercle ainsi. |
| Le reste | Inchangé. | Rien d'autre n'y est faux (Juridique, même rapport, 1.3). Contrôlé de nouveau dans f383ba0 : nom du cercle de démonstration et ses quatre membres (`demonstration.ts`), dix membres au plus (`contrat.ts`, `cercle_complet`), pseudo de 24 signes (`config.ts`), nom de cercle de 40 (`routes/cercles.ts`). |

**Ce qui n'y entre pas, à dessein.**
- Rien sur TestFlight, les proches, Android ou la version navigateur : le texte doit resservir tel quel pour l'App Store, et D-094 point 2 interdit de nommer Android dans les mots de l'iPhone (règle 2.3.10 d'Apple). (27 décembre : la page publique de confidentialité, elle, nomme le navigateur, Chrome et Google, jamais Android : D-175. Les notes n'en disent toujours rien.)
- Aucune citation de la règle 5.1.1 (ix) (D-077 point 6).

---

## 3. La description de test (texte A) et « What to Test » (texte B)

Les deux textes sont ceux de Juridique, mot pour mot (`rapports/testflight-proches-juridique.md`, 1.1 et 1.3), déjà repris dans le brouillon 5.6 (gestes 2 et 7). Ils sont dans le message, partie « Les textes à copier ». Rien n'y change aujourd'hui :
- « Qui, durée, droits » ne porte toujours pas de ligne sur TestFlight (avis de Juridique, option (c)) : la description reste la seule information des testeurs, avec « What to Test » ;
- la liste de ce qu'Apple montre au porteur, testeur par testeur, est celle que Juridique a lue chez Apple le 22 décembre.

Ce que l'aide d'Apple confirme ce jour : la description est obligatoire ; ses mises à jour s'affichent dans l'application TestFlight ; l'adresse de **Feedback Email** sert aussi d'adresse de réponse aux invitations par e-mail (« Provide test information »).

---

## 4. Le prix de la commande qui fabrique le lien

**Ce que fait la commande.** `scalingo run` démarre un conteneur à part (« one-off »), copie de l'environnement du serveur, le temps de lancer `node outils/lien-relecture.ts`. Le conteneur est détruit à la fin. Le conteneur `web` n'est ni arrêté ni redémarré.

**Lu à la source le 23 décembre 2026** (pages téléchargées par le réseau de la session ; l'outil de lecture des pages ne les atteignait pas) :

| Fait, mot pour mot ou presque | Page (date de mise à jour indiquée par la page) |
|---|---|
| « A one-off container has, by default, access to 512 MiB memory (equivalent to a size M). » | [Application Tasks – One-Off Containers](https://doc.scalingo.com/platform/app/tasks) (21 Oct 2026) |
| Taille M, 512 Mo, région standard : 14,40 € ; « Prices are estimated on a 30 days basis, VAT excluded. » | [Pricing](https://scalingo.com/pricing) (sans date) |
| « All our services are billed by the minute. » En France, la TVA s'ajoute. | [Pricing](https://scalingo.com/pricing), FAQ |
| Les « one-off » sont dans la consommation facturée : « containers, add-ons, databases, one-off containers ». « Most of our products and services are billed by the minute. » | [Billing Process](https://doc.scalingo.com/platform/billing/process) (18 Sep 2025) |
| « If your job runs during 5 minutes, you will be billed 5 minutes of an M container. » | [Scalingo Scheduler](https://doc.scalingo.com/platform/app/task-scheduling/scalingo-scheduler) (24 Feb 2026) |
| « a 30-day free trial » ; « You are not charged while the free trial is active. » ; « a maximum of 1 application using a maximum of 5 containers (S or M size) ». | [Free Trial](https://doc.scalingo.com/platform/getting-started/free-trial) (01 Oct 2026) |
| Un « one-off » est arrêté d'office après une heure sans rien écrire. La commande demande le port TCP 5000. | [Application Tasks](https://doc.scalingo.com/platform/app/tasks) |
| Tout ce qu'une commande « one-off » reçoit et affiche est gardé, chiffré, dans l'onglet Activity du tableau de bord. | [Application Tasks](https://doc.scalingo.com/platform/app/tasks), « Audit Logs » |

**Le prix.**
- **Pendant l'essai gratuit : 0 €.** Rien n'est facturé pendant l'essai. La commande fait tourner deux conteneurs M en même temps (`web` et la commande), sous la limite de cinq. La page de l'essai ne parle pas des « one-off » : qu'ils comptent dans les cinq est une lecture, sans effet ici. L'essai court jusque vers le 20 janvier d'après le pas-à-pas App Store (en-tête) ; la date exacte est sur le tableau de bord du porteur.
- **Après l'essai : environ 0,0004 € TTC la minute.** 14,40 € ÷ 43 200 minutes (30 jours) ≈ 0,00033 € hors taxes la minute, soit 0,0004 € avec la TVA de 20 %. Une commande d'une minute coûte donc moins d'un centime. Une heure entière, le plus long avant l'arrêt d'office, coûterait 0,024 € TTC.
- **Contrôle** : 14,40 € pour le serveur, plus 7,20 € pour la plus petite base PostgreSQL (« starter 512M », même page), font 21,60 € hors taxes, soit 25,92 € TTC par mois : ce sont les « environ 26 € TTC par mois » des guides (D-069 ; premier pas-à-pas, partie 3).
- **Le même prix vaut pour les deux autres commandes du même outil**, `--effacer` puis `--retirer` (pas-à-pas App Store, 6.3), et pour une reprise si le lien se perd.

**Avant de lancer** : l'accord écrit du porteur sur ce prix (D-063), par le QCM de la partie 6. Le brief de l'équipe parlait d'un essai de 28 jours ; la page de Scalingo dit 30 jours, comme les guides de l'équipe.

**Juridique, sur l'onglet Activity.** Le lien du relecteur y reste, chiffré, lisible par les seuls membres de l'application chez Scalingo (le porteur). C'est acceptable : le lien n'ouvre qu'un cercle de démonstration. Une capture de cet onglet ne doit jamais venir à l'équipe (ajouté à la liste du message).

---

## 5. La version à choisir au geste 21

**Le choix : la version installée sur l'iPhone du porteur, `1.0 (N)`**, N étant le numéro qu'il lit dans TestFlight (geste 18). C'est sans doute la seule fabrication dans TestFlight : elle vient de l'envoi de D-096 (f383ba0), les envois précédents ayant été refusés pour la signature. `chemin-app-store.md`, 4.1, la nomme « version 18 » : si le porteur lit un autre numéro, il le prend quand même, et l'équipe recoupe.

**Pourquoi on n'attend pas la suivante**, qui apporte les écrans du premier jour (`docs/etape-6/premier-jour-propositions.md`) :
1. **La relecture complète se fait une fois.** Aide d'Apple, vérifiée ce jour : « The first build you submit requires a full review, but later builds for the same version might not » (« Invite external testers ») ; « A review is required only for the first build. Subsequent builds may not require a full review » (« TestFlight overview »). Demander la relecture maintenant, c'est faire passer cette relecture complète pendant qu'on construit la suite. « Might not » n'est pas une promesse : Apple ne dit pas ce qui déclenche une nouvelle relecture complète.
2. **La suivante n'existe pas encore.** Il lui faut les réponses du porteur à trois questions, le code, sa relecture, une mise en ligne du serveur, une fabrication, chacune avec son « allez-y ». La fabrication dépend aussi d'un Mac libre chez GitHub et de la signature, qui a déjà échoué trois fois. Pendant les fêtes, cela peut prendre plusieurs jours.
3. **C'est la version que le porteur a jouée**, et celle que décrivent les notes. Une version avec de nouveaux écrans pourrait demander d'autres notes, à relire.
4. **Rien n'est perdu** : quand la suivante arrive, le porteur l'ajoute au groupe `Proches` (bouton **+** à côté des fabrications du groupe, aide d'Apple), avec son propre « What to Test ». Les proches passent à la nouvelle version par TestFlight.

**Ce que l'équipe doit tenir pour en profiter.**
- **Le numéro de version reste « 1.0 »** pour les fabrications suivantes : seule la fabrication change (`jeu/DECISIONS-TECHNIQUES.md`, 1.10). Apple parle de « later builds for the same version ».
- **Une seule fabrication par version peut être en relecture à la fois** (aide d'Apple) : si la suivante arrive pendant cette relecture, elle attend l'accord.

**Désaccord nommé.** UX, dans son rapport sur le premier jour (`rapports/premier-jour-ux.md`, limite 3), écrivait : « Si cette relecture n'est pas encore demandée, mieux vaut y inclure ces changements. » Ce guide recommande l'inverse, sur le brief de l'orchestrateur, pour les raisons 1 et 2 : UX, dans ce guide, s'y range, puisque la limite 3 demandait justement de vérifier si une nouvelle version repasse par la relecture complète. `premier-jour-propositions.md`, « Après les réponses », point 4, a été corrigé le 23 décembre dans ce sens (« elle part avec la version déjà dans TestFlight »).

---

## 6. La question qui suit le message (QCM, après « j'ai lu »)

Une seule question, posée quand le porteur a dit qu'il a lu (D-082).

- **En-tête** : « Prix du lien »
- **Question** : « Le lien du relecteur se fabrique par des commandes chez Scalingo : celle d'aujourd'hui, puis deux autres plus tard. Vous êtes d'accord pour ce prix ? »
- **Options** :
  1. **« D'accord pour ces commandes (Recommandé) »** : le lien aujourd'hui (et une reprise s'il se perd), puis deux commandes après la sortie. Chacune : 0 € pendant l'essai gratuit, moins d'un centime après.
  2. **« Pas maintenant »** : la relecture d'Apple attend, vos proches aussi ; l'envoi à l'App Store aura besoin du même lien.

La réponse 1 vaut accord écrit au sens de D-063 pour la commande du lien, ses reprises si le lien se perd, et les commandes `--effacer` et `--retirer` du pas-à-pas App Store, 6.3, au prix de la partie 4. Elle ne vaut pour aucune autre dépense. À inscrire au journal avec elle (Cohérence) : la lecture « pas d'« allez-y » pour demander cette relecture », comme lecture de l'équipe, renversable ; et le fait qu'une invitation est partie avant les préalables de D-083 point 2 (limite 7).

---

## 7. Pour l'équipe, avant d'envoyer le message

1. **Google** : le 23 décembre, le porteur a publié l'écran d'accord de Google (« En production »), posé les deux réglages chez Scalingo et redémarré le serveur avec succès. L'écran d'accord de Google est publié, pas en mode test : sinon le relecteur ne pourrait pas s'y connecter. La vérification sur l'iPhone (premier pas-à-pas, 5.5, fin) a réussi le même jour, après plusieurs boucles de la validation en deux étapes de Google (`rapports/google-boucle-iphone-frontend.md` : feuille privée, correction proposée `privee: false`, à valider par UX puis le porteur). Si Google cessait de marcher, ne pas envoyer le message tel quel : soit réparer 5.5 d'abord, soit retirer « (Google is also offered) » du texte C, la parenthèse et l'espace d'avant compris. Dans ce cas, 5.5 ne se fait pendant la relecture que sur demande de l'équipe (la formule du message ; 5.5, « Quand », deuxième réserve).
2. **Le serveur** répond ; il sert `/.well-known/apple-app-site-association` ; `/confidentialite` montre le nom et l'adresse de contact.
3. **Les textes** : assez de jours devant le jeu pour toute la relecture, sans délai publié. Le pas-à-pas App Store, 1.9, demande 21 jours avant l'envoi à l'App Store ; viser la même marge ici, avec les contrôles C26 et C27. Un jour sans texte est sauté (D-077 point 3) : le relecteur pourrait tomber dessus.
4. **La version dans TestFlight** : si elle ne vient pas de f383ba0, refaire les contrôles de la partie 2 (tableau) sur sa version.
5. **Le calendrier de l'équipe pendant la relecture** : la mise en ligne du 24 décembre (nouveaux écrans) reste possible, sur « allez-y », et redémarre le serveur quelques secondes. L'essai de la coupure (`web` à 0) ne se fait pas pendant la relecture d'essai, mais après (choix de l'orchestrateur). Si la relecture d'essai dure encore le jour de l'envoi à l'App Store, l'orchestrateur tranche : la coupure pendant cette relecture, ou l'envoi retardé, dit au porteur. *(23 décembre au soir : sans objet. Il n'y a plus de relecture d'essai (D-098), et le porteur ne fera pas l'essai à la main ; sa condition est suspendue, pas levée (D-101 point 2).)* Avant la mise en ligne du 24, l'équipe vérifie que la version en relecture (f383ba0) joue encore le parcours du relecteur sur le nouveau serveur.
6. **Back-end a confirmé la ligne du geste 7** le 23 décembre, par lecture du code (`rapports/etape3-commande-lien-backend.md`) : dossier de départ `jeu/`, Node 22.24.0, réglages lus comme le serveur, droits en base suffisants en mode repli, rien d'affiché que le lien ou des nombres. L'outil et ce qu'il importe sont identiques entre la version en ligne (f383ba0) et le dépôt. Elle n'a jamais tourné chez Scalingo : d'où la ligne « se termine sans rien afficher » de « Si ça bloque ».
7. **Le circuit** : Cohérence, puis le Vérificateur, sur le modèle de relecture (D-071, D-088), sont passés ; leurs corrections sont appliquées.

---

## Limites et doutes

1. **Le prix est lu à la source, mais calculé.** Scalingo donne un prix pour 30 jours et une facturation à la minute ; le prix d'une minute est notre division. Aucune page ne parle d'un minimum par commande. La page de l'essai gratuit ne nomme pas les « one-off » : « 0 € pendant l'essai » s'appuie sur « You are not charged while the free trial is active ». Si une facture disait autre chose, le porteur l'écrit à l'équipe (le message le lui dit). Si l'essai gratuit refusait les commandes ponctuelles, le geste 7 échouerait et tomberait dans « Autre chose ».
2. **Les gestes sous Windows n'ont jamais été essayés sur un PC**, comme ceux du pas-à-pas App Store, partie 2. L'adresse du fichier .zip est vérifiée ce jour sur la [page d'installation de l'outil](https://doc.scalingo.com/tools/cli/start) (« Windows 64 bits users », mise à jour du 29 novembre 2023), qui parle du fichier `scalingo.exe` ; cette page conseille git-bash, que ce guide remplace par PowerShell, sans essai. Le port 5000, cause du « timeout », est vérifié sur la même page (`one-off.osc-fr1.scalingo.com:5000`). Les questions de l'outil (« Username or email: », « Password: », « OTP: », « Hello ») sont reprises du pas-à-pas, d'où les ▲.
3. **Les écrans d'Apple.** Vérifiés ce jour : **Apps**, l'onglet **TestFlight**, **Additional**, **Test Information**, le choix de la langue, **Invitation Experience** et **App Information**, **Beta App Description**, **Feedback Email**, le **+** à côté de **External Testing**, **Create**, **Tester Feedback** et ses deux **Disable**, **Add Builds**, les menus de plateforme et de version, **Add**, **What to Test**, **Automatically notify testers**, **Submit Review**, les statuts **Waiting for Review**, **In Beta Review**, **Ready to Test**, **Testing** et **Rejected**, **App Review** sous **General**. Non vus, d'où les ▲ : le libellé de la langue, **Privacy Policy URL** et **Marketing URL** dans TestFlight, le titre **Beta App Review Information**, les libellés du contact, **Sign-in required** et le champ des notes dans TestFlight, **Save**, une éventuelle pièce jointe, le nom de l'onglet des réglages du groupe. La page de référence que « Provide test information » donne pour les champs de la relecture d'essai mène à celle de l'App Store, sans partie TestFlight.
4. **Le téléphone** : l'aide d'Apple exige le + et l'indicatif pour le contact de la relecture de l'App Store. Pour celle de TestFlight, c'est supposé.
5. **Un refus coûte une fabrication.** Le tableau des statuts d'Apple dit d'une version « Rejected » : « can no longer be used in TestFlight », « Not visible in TestFlight » pour les testeurs internes comme externes. Deux inconnues : l'application déjà installée sur l'iPhone du porteur s'ouvre-t-elle encore, et cette version peut-elle encore partir à l'App Store ? Si la réponse est non aux deux, un refus de la relecture d'essai couperait le jeu du porteur jusqu'à une nouvelle fabrication, avec son « allez-y ». L'ordre fixé par D-083 point 2 (la relecture d'essai maintenant, l'App Store sans l'attendre) n'est pas remis en cause ici ; le risque est dit au porteur.
6. **L'e-mail d'acceptation** : Apple l'envoie aux utilisateurs qui ont le rôle Admin. Le porteur est titulaire du compte ; qu'il le reçoive est supposé (▲).
7. **Une invitation Elenchos est déjà partie** chez un proche (retour 5 du porteur, `premier-jour-propositions.md`), avant les préalables de D-083 point 2 (la page « si les données fuient », l'information des testeurs) et ceux du brouillon 5.6 (la vidéo, l'essai de la coupure ; ce dernier suspendu depuis, D-101 point 2). Sans effet sur les données : sans TestFlight, ce proche ne peut pas installer Elenchos. Le serveur lui a servi la page d'invitation, mais ni réponse ni compte de lui n'existent sur le serveur. Que son invitation serve encore dépend de deux choses : sa date (7 jours) et la vidéo choisie. La vidéo habituelle efface le cercle du porteur ; la variante sans effacement, que Back-end juge faisable sous conditions (`rapports/video-relecteur-compte-a-part-backend.md`), est retenue par délégation le 23 décembre au soir (D-102 point 1 ; `rapports/pere-plus-tot-video-sans-effacer.md`) : la vidéo ne touche plus le cercle du porteur. D'où le « s'il le faut, une nouvelle invitation » du message.
8. **Le lien du relecteur reste un mois dans la boîte du porteur, et chez Scalingo** (onglet Activity, chiffré). Il n'ouvre qu'un cercle de démonstration, sans aucune donnée de vrai joueur ; quelqu'un qui le trouverait créerait au plus un compte de relecteur, effacé sous 30 jours. Acceptable (Juridique).
9. **La mise en ligne du 24 tombe sans doute pendant la relecture.** Elle redémarre le serveur quelques secondes ; un relecteur qui joue à ce moment pourrait voir une erreur. Le risque est pris par l'équipe, qui choisit l'heure ; il n'est pas chiffrable.
10. **L'adresse de contact devient visible des proches dans TestFlight** (Feedback Email). Elle est déjà publique par choix du porteur (D-076 point 4) : rien de nouveau.
11. **Restent ouverts, hors de ce guide** (brouillon 5.6, « Pour l'équipe ») : la promesse « te retire de TestFlight quand tu passes » n'est tenue qu'à quelques jours près ; la durée pendant laquelle Apple garde les données de TestFlight des proches ; un proche de 15 à 17 ans dans un cercle familial.
12. **À essayer avec de vraies personnes** : les gestes de Windows par le porteur lui-même ; la lecture de la description et de « What to Test » par les proches dans TestFlight.

---

## Décisions touchées

**Aucune décision du porteur n'est modifiée.** Ce guide applique :
- **D-063** : le prix des commandes est lu à la source et présenté avant (partie 4), et rien ne se lance sans l'accord écrit (partie 6).
- **D-083 point 2** : la relecture de la version d'essai pour 3 à 5 proches, demandée par le porteur lui-même ; l'App Store ne l'attend pas ; la commande prévue pour l'App Store est avancée, avec son prix d'abord.
- **D-075 point 2** : la règle des heures reste suspendue. Demander la relecture est un geste du porteur dans App Store Connect, sans mise en ligne ni fabrication : il ne demande pas d'« allez-y ». Lecture de l'équipe, confirmée par Cohérence, à inscrire au journal avec la réponse au QCM.
- **Pas-à-pas App Store, 5.3, étendu** : « ne changez rien chez Scalingo pendant la relecture » y vaut pour la relecture de l'App Store. Ce guide l'étend à la relecture d'essai, par prudence de l'équipe, et l'adoucit : « de vous-même : seulement quand je vous le demande ». Ce n'est pas une décision du porteur. L'équipe garde ainsi la main pour la mise en ligne du 24 décembre ; l'essai de la coupure attend la fin de la relecture d'essai (partie 7, point 5). Collision nommée, non tranchée : cet essai doit précéder l'envoi à l'App Store (D-078 point 3 ; pas-à-pas App Store, 1.7), qui n'attend pas la relecture d'essai (D-083 point 2). Si la relecture d'essai dure encore le jour de l'envoi, l'orchestrateur tranche : la coupure pendant cette relecture, ou l'envoi retardé, dit au porteur. *(23 décembre au soir : collision sans objet, faute de relecture d'essai (D-098) et d'essai à la main (D-101 point 2).)*
- **D-076 points 3 et 4** : le téléphone ne va qu'à Apple ; l'adresse de contact, déjà publique, sert de Feedback Email.
- **D-077 point 2** : la phrase sur l'iPad sort des notes de cette relecture seulement, faute d'essai ; la décision tient. **D-077 point 6** : aucune citation de la règle 5.1.1 (ix).
- **D-078 point 1 (ratifié le 23 décembre, D-101 point 1)** : la seule exception à la formule de 5.3 est une fuite de données ; la page qui l'explique a été remise au porteur le 23 décembre.
- **D-082** : la forme du message. **D-094 point 2** : aucun mot d'Android ni du navigateur dans les textes pour Apple. (27 décembre : la page publique de confidentialité, elle, nomme le navigateur, Chrome et Google, jamais Android : D-175. Les notes n'en disent toujours rien.)
- **D-048, D-052 point 3** : rien sur un joueur ne va à l'équipe ; la commande n'affiche que le lien.
- **D-092 à D-096** : aucune mise en ligne ni fabrication n'est demandée ; la version relue est celle de D-096.
- **La vidéo pour Apple** : ce guide n'en dit rien de plus que son existence. La variante qui n'efface pas le compte du porteur (`rapports/video-relecteur-compte-a-part-backend.md`) est retenue par délégation le 23 décembre au soir (D-102 point 1), sans question à part ; gestes : pas-à-pas App Store, partie 3 (`rapports/pere-plus-tot-video-sans-effacer.md`).

**Documents d'équipe touchés** (seul `chemin-app-store.md` est corrigé avec ce fichier, à la demande de l'orchestrateur) :
- `premier-jour-propositions.md`, « Après les réponses », point 4 : corrigé le 23 décembre, il dit déjà que la relecture part avec la version dans TestFlight. Reste contredit `rapports/premier-jour-ux.md`, limite 3 (désaccord nommé, partie 5).
- `chemin-app-store.md` : corrigé le 23 décembre pour le prix, maintenant vérifié (0.3, ligne A P du 23 décembre, 1.8, 4.1, 5 point 1, 7.8, limite 9), et pour le point 4 de `premier-jour-propositions.md`, corrigé le 23 décembre (4.1). Reste : il dit « environ 30 minutes » pour cette étape, ce guide 35 (3 + 15 + 10 + 6 = 34) ; à aligner avant qu'il parte au porteur. `prochaines-etapes-famille.md`, déjà lu par le porteur, dit aussi 30 : l'écart de cinq minutes ne change aucun geste.
- `sortie/testflight-proches-gestes.md` : ses gestes 1 à 8 sont remplacés par les parties 1 à 3 du message. Dans son tableau « En cas de souci », la ligne « Un proche n'a pas d'iPhone » dit encore qu'un proche sur Android ne peut pas jouer : c'est faux depuis D-094 point 1. Son « Pour l'équipe, quand l'équipe envoie les notes » est appliqué ici.
- `pas-a-pas-app-store.md`, en-tête, 1.8, partie 2 et 6.3, et `prochaines-etapes-famille.md`, limite 5 : le prix « non vérifié ▲ » peut devenir « 0 € pendant l'essai gratuit, environ 0,0004 € TTC la minute après (page des tarifs de Scalingo, lue le 23 décembre 2026) ».
- `rapports/etape3-relecture-apple-auteur.md` : il dit encore « le prix n'est pas vérifié à la source » et « cette invitation ne servira pas ». Rapport historique, laissé tel quel : ne pas le citer au porteur.
- `sortie/echeances.md`, ligne 20 : l'information des testeurs est faite par les gestes 15, 20 et 22, avant tout testeur extérieur.

---

## Sources

Lues le 23 décembre 2026 :
- Apple, [Invite external testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers) : le groupe, Add Builds, What to Test, Submit Review, la relecture complète de la première fabrication, l'e-mail aux administrateurs, Rejected et App Review, le lien public.
- Apple, [Provide test information](https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-test-information) : Test Information, la langue, Invitation Experience, Beta App Description, Feedback Email.
- Apple, [View tester feedback](https://developer.apple.com/help/app-store-connect/test-a-beta-version/view-tester-feedback) : Tester Feedback, Disable.
- Apple, [App build statuses](https://developer.apple.com/help/app-store-connect/reference/app-uploads/app-build-statuses) : les statuts, dont Rejected.
- Apple, [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview) : « A review is required only for the first build ».
- Apple, [App Review information](https://developer.apple.com/help/app-store-connect/reference/app-review-information) : le téléphone au format international, les notes de 4 000 octets (pour l'App Store).

Scalingo, lues à la source le 23 décembre 2026 (téléchargées par le réseau de la session ; l'outil de lecture des pages ne les atteignait pas) :
- [Pricing](https://scalingo.com/pricing) : M, 512 Mo, 14,40 € pour 30 jours hors TVA ; « All our services are billed by the minute » ; la TVA en France ; « starter 512M » à 7,20 €.
- [Application Tasks – One-Off Containers](https://doc.scalingo.com/platform/app/tasks) (mise à jour du 21 octobre 2026) : 512 MiB par défaut, « equivalent to a size M » ; le port 5000 ; l'arrêt après une heure ; « Audit Logs » (onglet Activity).
- [Container Sizes](https://doc.scalingo.com/platform/internals/container-sizes) (18 septembre 2026) : « The default container size is M ».
- [Scalingo Scheduler](https://doc.scalingo.com/platform/app/task-scheduling/scalingo-scheduler) (24 février 2026) : « you will be billed 5 minutes of an M container ».
- [Billing Process](https://doc.scalingo.com/platform/billing/process) (18 septembre 2025) : les « one-off containers » dans la consommation, « billed by the minute ».
- [Free Trial](https://doc.scalingo.com/platform/getting-started/free-trial) (1er octobre 2026) : 30 jours, « You are not charged while the free trial is active », 1 application, 5 conteneurs S ou M.
- [Install Scalingo CLI](https://doc.scalingo.com/tools/cli/start) (29 novembre 2023) : le fichier .zip pour Windows 64 bits, `scalingo.exe`, `one-off.<REGION NAME>.scalingo.com:5000`.

Dans le dépôt : `jeu/outils/lien-relecture.ts` (la phrase et la forme du lien) ; `jeu/src/serveur/config.ts`, `demonstration.ts`, `pages.ts`, `routes/cercles.ts`, `contrat.ts` ; `jeu/public/textes/accueil.js`, `reglages.js` ; `jeu/public/ecrans/compte.js` (le bouton Google), tous lus dans f383ba0 ; `jeu/DECISIONS-TECHNIQUES.md`, 1.10.
