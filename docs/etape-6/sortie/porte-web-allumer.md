# Allumer la version navigateur : le guide du porteur

*23 décembre 2026. Front-end et Back-end, à la demande de l'orchestrateur, après la fusion de la version navigateur dans la branche de travail. Ce guide remplace le premier pas-à-pas des clés (`docs/etape-6/porte-web-cles-pas-a-pas.md`), écrit pour un gestionnaire de mots de passe que le porteur n'a pas. Il en garde les gestes et y ajoute : ce qui doit être fait avant ; la copie de secours dans un fichier texte, puis sur une clé USB, comme pour les clés du serveur ; le presse-papiers de Windows ; les vérifications sur le PC, l'iPhone et un téléphone Android ; l'invitation du père et son moment. Les mots d'Elenchos sont ceux du code de l'application, vus dans les tests du navigateur, jamais sur un vrai téléphone Android. Les mots de Scalingo, de Windows et de Chrome sont marqués ▲ : l'équipe ne les a pas vus. Revue de code de la fusion : OK avec corrections, faites le 23 décembre (`docs/etape-6/rapports/porte-web-revue-fusion.md`). Cohérence : compatible avec réserves, ses vingt corrections appliquées le 23 décembre (`docs/etape-6/rapports/porte-web-guide-coherence.md`). Vérificateur : OK avec corrections (23 décembre). Revue de code de l'écran hors de Chrome : OK avec corrections, faites le 23 décembre (`docs/etape-6/rapports/porte-web-hors-chrome-revue.md`) ; le garde-fou du message de 18h, le message au père et ses cinq questions suivent l'avis d'UX du même jour (`docs/etape-6/rapports/porte-web-garde-fou-ux.md`). Le guide part en deux messages : « Message 1 : allumer », puis « Message 2 : inviter votre père », le jour où l'équipe écrit « Vous pouvez inviter votre père ».*

*Relu le 23 décembre au soir par le Vérificateur, avec les guides de la vidéo sans effacer (`docs/etape-6/rapports/guides-sans-effacer-verificateur.md`, OK avec corrections) ; ses corrections 12 à 14 sont appliquées après la fusion (les quatre choses du début, l'étape 7, les renvois, Google au registre).*

*Aligné le 24 décembre sur les phrases du message de 18h depuis l'icône (étape 5 et limite 14) : « Son téléphone lui demande », le bouton qui revient, le chemin de l'icône.*

## Message 1 : allumer

### Ce que vous allez faire

Le signe ▲ marque un mot que je n'ai pas vu sur votre écran : il peut différer un peu.

Votre père jouera dans Chrome, sur son téléphone Android, dans votre cercle. Il ne télécharge rien : il touche le lien d'invitation que vous lui envoyez.

La version pour Chrome est déjà dans le serveur, mais éteinte. Pour l'allumer, vous posez un réglage chez Scalingo. Pour que le message de 18h lui arrive, vous créez ensuite deux clés et vous les donnez au serveur.

La deuxième clé est un secret. Vous la créez vous-même, dans votre navigateur. L'équipe ne la voit jamais. Elle n'existe que chez vous et chez Scalingo.

**Durée.** Environ 30 minutes sur votre PC, en une fois. C'est plus long que la dizaine de minutes annoncée : la copie de secours et les vérifications s'y ajoutent. L'invitation de votre père viendra dans un second message. **Coût : 0 €.**

### Avant de commencer (5 minutes)

Quatre choses doivent être vraies.

1. **La connexion avec Google est faite.** Vous l'avez vérifiée le 23 décembre. Dans Chrome, votre père ne pourra entrer qu'avec Google.
2. **Vous avez reçu mon message : « La version navigateur est en ligne, encore éteinte. »** Ce guide vient après votre « allez-y » écrit, que je vous demande en une seule question. Cet « allez-y » couvre vos gestes de ce guide ; la mise en ligne du code, éteint, relève de votre accord par défaut. Une fois Elenchos sur l'App Store, il se donne la veille.
3. **L'heure.** Commencez au plus tard à 16h45, ou après 18h30. Pas entre 17h30 et 18h30 : chaque redémarrage peut couper le jeu une minute ou deux, et le message de 18h de vos proches serait retardé. Une fois Elenchos sur l'App Store : jamais de 15h à 19h, ni le dimanche. Pas non plus pendant la relecture d'Apple : entre l'envoi à Apple et sa réponse, on ne change aucun réglage et on ne redémarre pas.
4. **Le presse-papiers de Windows.** La clé secrète va passer par un copier-coller. Windows peut garder une liste de vos copies, et même l'envoyer à votre compte Microsoft. Vérifiez d'abord :
   1. Menu **Démarrer**, tapez « Presse-papiers », puis ouvrez **Paramètres du Presse-papiers** ▲.
   2. Regardez deux interrupteurs : **Historique du Presse-papiers** ▲ et **Partager sur tous les appareils** ▲ (parfois « Synchroniser entre les appareils » ▲).
   3. S'ils sont allumés, éteignez-les. Vous pourrez les rallumer à la fin.

Ouvrez ensuite deux choses sur votre PC :
- Scalingo : tapez à la main `https://dashboard.scalingo.com`, connectez-vous (mot de passe, puis code à six chiffres), puis ouvrez votre application `elenchos` ;
- le Bloc-notes : menu **Démarrer**, tapez « Bloc-notes ».

### Étape 1. Allumer la version navigateur (5 minutes)

1. Chez Scalingo, ouvrez l'onglet **Environment** ▲.
2. Cliquez sur le bouton qui ajoute un réglage (« Add variable », ou un « + » ▲). Deux cases apparaissent : le nom et la valeur.
3. Nom : `VOIE_WEB`. Valeur : `oui`, en minuscules. Validez, puis enregistrez si Scalingo vous le demande. Ce réglage n'est pas un secret.
4. Cliquez sur le bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant : enregistrer ne suffit pas. Si Scalingo vous propose lui-même de redémarrer, acceptez : cela revient au même.
5. Attendez deux minutes, puis ouvrez l'onglet **Logs** ▲. Vous devez voir :
   - une ligne « reglages incomplets » qui nomme `VAPID_CLE_PUBLIQUE` et `VAPID_CLE_PRIVEE`. Ce sont les deux clés qui manquent encore. D'autres lignes « reglages incomplets » nomment peut-être d'autres réglages : elles étaient déjà là, ne vous en occupez pas ;
   - une ligne qui contient « porte web » et « "nombre":0 ». Elle veut dire : la version navigateur est allumée, encore sans message de 18h ;
   - plus bas encore, la ligne « demarrage » qui contient « pret ».

Si vous voyez autre chose, regardez « Si quelque chose ne va pas », plus bas.

### Étape 2. Créer les deux clés, et leur copie de secours (4 minutes)

**Les « deux lignes ».** La page va vous montrer deux lignes de texte, comme celles-ci (les vraies seront différentes) :

```
VAPID_CLE_PUBLIQUE=BOx3k9…
VAPID_CLE_PRIVEE=q8Zk3V…
```

- Avant le signe « = », il y a le nom du réglage.
- Après le « = », il y a la clé. La première fait 87 signes et commence par un B. La seconde, le secret, fait 43 signes.

**Les gestes.**

1. Dans un nouvel onglet de Chrome ou d'Edge, sur votre PC, ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer-message`. Si votre application Scalingo porte un autre nom, remplacez « elenchos » par ce nom.
2. La page « Préparer le message dans le navigateur » s'affiche. Cliquez sur **Créer les deux clés**. Les deux lignes apparaissent.
3. Cliquez sur **Copier les deux lignes**. Le bouton affiche alors « Copié ».
   - S'il affiche « Sélectionnez les deux lignes et copiez-les à la main », sélectionnez-les avec la souris, puis appuyez sur **Ctrl+C**.
4. Gardez cet onglet ouvert, et **ne le rechargez pas** : les deux lignes disparaîtraient.
5. La page rappelle ensuite les gestes en bref. Ce guide les détaille : suivez-le.
6. Dans le Bloc-notes, appuyez sur **Ctrl+V** : les deux lignes apparaissent.
7. Cliquez sur **Fichier**, puis **Enregistrer sous**. Choisissez le dossier où vous gardez vos fichiers des clés Apple et `elenchos-serveur.txt`. Ce ne doit être ni un dossier partagé, ni un dossier envoyé dans le nuage, comme OneDrive.
8. Nommez le fichier « elenchos-message-navigateur.txt », puis cliquez sur **Enregistrer**. Laissez le Bloc-notes ouvert.

Ce fichier est moins précieux que celui des clés du serveur. Si vous le perdiez, rien ne serait perdu : on créerait deux autres clés, et, d'après nos essais sur ordinateur, votre père n'aurait qu'à rouvrir le jeu une fois.

### Étape 3. Donner les clés au serveur (4 minutes)

Revenez chez Scalingo, sur l'onglet **Environment** ▲. Ajoutez les deux réglages, un par un.

Dans le Bloc-notes, chaque ligne doit tenir sur une seule ligne de l'écran. Si la première se coupe en deux, élargissez la fenêtre, ou décochez **Affichage** › **Retour automatique à la ligne** ▲. Sinon, Maj+Fin ne prendrait que le début de la clé.

1. Cliquez sur le bouton qui ajoute un réglage ▲. Dans la case du nom, tapez `VAPID_CLE_PUBLIQUE`.
2. Pour la valeur, passez au Bloc-notes :
   - cliquez juste après le « = » de la première ligne ;
   - appuyez sur **Maj+Fin** : la fin de la ligne se sélectionne, et seulement elle ;
   - appuyez sur **Ctrl+C**.
3. Revenez chez Scalingo, cliquez dans la case de la valeur, appuyez sur **Ctrl+V**, puis validez ce réglage.
4. Faites de même pour `VAPID_CLE_PRIVEE`, avec la deuxième ligne.
5. Enregistrez, si Scalingo vous le demande. Si Scalingo redémarre l'application de lui-même à chaque enregistrement ▲, laissez-le faire et continuez.
6. Vérifiez la liste : `VOIE_WEB` vaut `oui`, et `VAPID_CLE_PUBLIQUE` et `VAPID_CLE_PRIVEE` y sont.
7. Pour chacune des deux clés, comparez les quatre derniers signes chez Scalingo et dans le Bloc-notes, sur la ligne du même nom ▲. S'ils diffèrent, supprimez ce réglage et refaites-le. Si Scalingo cache les valeurs, passez ce point.

Fermez ensuite le Bloc-notes. S'il vous demande d'enregistrer, choisissez **Ne pas enregistrer** ▲ : votre fichier est déjà bon.

### Étape 4. Redémarrer, puis lire les journaux (4 minutes)

1. Cliquez sur **Restart** ▲, comme à l'étape 1.
2. Attendez deux minutes, puis ouvrez l'onglet **Logs** ▲. Cherchez la dernière ligne qui contient « porte web ». Elle doit maintenant contenir **« "nombre":1 »** : le message de 18h par Chrome est prêt.
3. Aucune ligne « reglages incomplets » ne doit plus nommer `VAPID_CLE_PUBLIQUE` ni `VAPID_CLE_PRIVEE`.
4. La dernière ligne « demarrage » contient « pret ».
5. Revenez à l'onglet de l'étape 2, et rechargez-le. La page des clés ne doit plus s'afficher : Chrome montre une page d'erreur ▲. C'est le signe attendu.

Les journaux ne montrent jamais la valeur d'une clé. Si vous m'écrivez une ligne, recopiez seulement ses mots, sans la date ni ce qui la suit en début de ligne.

### Étape 5. Vérifier (5 minutes)

**Sur votre PC (1 minute).** Ouvrez `https://elenchos.osc-fr1.scalingo.io/jouer/`. La page doit dire « Elenchos se joue sur un téléphone » et « Ouvre ce lien sur le tien. ». C'est normal : sur un ordinateur, on ne joue pas. Avant l'étape 1, cette adresse donnait une page d'erreur.

**Sur votre iPhone (1 minute).** Ouvrez Elenchos. Rien n'a changé : vous retrouvez votre cercle. Une seule chose change pour tous : l'aperçu du lien d'invitation, dans un message, ne dit plus « sur iPhone ».

**Sur un téléphone Android, si vous en avez un sous la main (2 minutes).** Celui de votre père, ou d'un proche qui vous le prête. Ce geste ne crée rien.
1. Ouvrez **Chrome**, pas un autre navigateur.
2. Tapez `https://elenchos.osc-fr1.scalingo.io/jouer/`.
3. L'accueil d'Elenchos s'affiche. En bas, il dit « Tu as reçu une invitation ? Touche son lien dans ton message. », puis le bouton **J'ai déjà un compte**. Il n'y a pas de bouton « Créer mon cercle » : dans Chrome, on n'entre que par une invitation.
4. Ne touchez rien d'autre, et fermez l'onglet.

Si vous n'avez aucun téléphone Android sous la main, passez : le premier soir de votre père servira de vérification.

**Écrivez-moi :**
> Version navigateur allumée : « "nombre":1 » dans les Logs, et la page /jouer/ s'affiche sur le PC. [Sur Android : l'accueil s'affiche, sans « Créer mon cercle ». / Pas de téléphone Android sous la main.]

### Étape 6. Ranger, tout de suite (3 minutes)

1. Videz le presse-papiers : dans **Paramètres du Presse-papiers** ▲, cliquez sur **Effacer** ▲. Si vous ne trouvez pas ce bouton, sélectionnez un mot quelconque et appuyez sur **Ctrl+C** : le presse-papiers ne garde plus la clé.
2. Si vous aviez éteint les deux interrupteurs du presse-papiers, vous pouvez les rallumer.
3. Copiez `elenchos-message-navigateur.txt` sur votre clé USB, à côté de `elenchos-serveur.txt`, et rangez la clé chez vous.

### Si quelque chose ne va pas

| Ce que vous voyez | Ce que vous faites |
|---|---|
| À l'étape 1, aucune ligne ne contient « porte web » | La version navigateur n'est pas encore dans le serveur, ou le réglage est mal écrit. Vérifiez `VOIE_WEB` et `oui`, en minuscules, sans espace. Redémarrez. Si la ligne ne vient toujours pas, écrivez-le-moi. |
| Une ligne contient « porte web impossible » | Rien n'est cassé : le jeu marche pour l'iPhone, sans la version navigateur. Écrivez-moi le mot qui suit « erreur ». |
| La page des clés ne s'affiche pas à l'étape 2 (page d'erreur ▲) | L'étape 1 n'a pas été prise en compte. Vérifiez le réglage, redémarrez, puis rouvrez la page. |
| La page dit « Ce navigateur n'a pas pu créer les clés. » | Ouvrez-la dans Chrome ou Edge, à jour. |
| À l'étape 4, la ligne « porte web » dit encore « "nombre":0 », ou une clé est encore nommée | Une clé a sans doute été mal collée. Ne créez pas d'autres clés. Ouvrez votre fichier `elenchos-message-navigateur.txt` dans le Bloc-notes. Chez Scalingo, supprimez les deux réglages `VAPID_…`, puis refaites l'étape 3 à partir de ce fichier, et l'étape 4. Si la ligne dit encore « "nombre":0 », écrivez-le-moi. |
| À l'étape 4, la page des clés s'affiche encore au bout de dix minutes | Le nouveau serveur n'a pas démarré. Écrivez-moi les mots de la dernière ligne qui contient « demarrage ». **Ne créez pas d'autres clés.** |

**Pour tout éteindre**, aux mêmes heures que pour allumer. Seule exception : une fuite de données, qui se traite à toute heure (page « Si les données fuient »). Chez Scalingo, onglet **Environment** ▲, supprimez `VOIE_WEB` ou mettez-le à `non`, puis redémarrez. Pour vos proches sur iPhone, le serveur refait exactement ce qu'il faisait avant. Votre père ne peut plus jouer, mais son compte et ses réponses restent : si vous rallumez, il les retrouve. Les deux clés peuvent rester : éteint, le serveur ne les lit pas.

### Ce que vous ne faites jamais

- M'envoyer une des deux clés, ou une capture de la page des clés, de l'onglet **Environment** ou de votre fichier.
- Supprimer ou changer les deux clés chez Scalingo une fois « "nombre":1 » vu, sauf si je vous le demande. Votre père ne recevrait plus le message jusqu'à ce qu'il rouvre le jeu.
- Envoyer l'invitation de votre père dans un groupe : chaque lien est pour une seule personne.

*Renvois : connexion avec Google, `docs/etape-6/pas-a-pas-etape1.md`, 5.5 ; les clés du serveur, `docs/etape-6/sortie/allumer-le-serveur-23-decembre.md` ; le contrat, `jeu/CONTRAT.md`, partie 12 ; les choix techniques, `jeu/DECISIONS-TECHNIQUES.md`, partie 6 ; D-094, D-099.*

## Message 2 : inviter votre père

### Étape 7. L'invitation de votre père (5 minutes)

**Quand.** Après mon message : « Vous pouvez inviter votre père. » L'équipe a encore deux vérifications à finir avant. La page « Si les données fuient » est lue, et vous avez répondu à sa question : c'est fait.

La vidéo pour le relecteur d'Apple ne touche plus votre cercle : vous la filmez avec un compte de passage. Votre père peut donc entrer au plus tôt jeudi 24 vers 19h30, après l'allumage.

Si la version navigateur a été allumée avant l'envoi à Apple, votre père peut jouer sans attendre sa réponse. Sinon, on allume après. Choisissez un moment où vous pouvez l'aider au téléphone : c'est le premier essai sur Android. Aidez-le pour les gestes, pas pour ses réponses : il devine les vôtres.

**Ce qu'il lui faut.**
- Un téléphone Android, avec **Chrome**. S'il a un Samsung, son navigateur habituel est peut-être « Samsung Internet » : il doit ouvrir le lien dans Chrome.
- Un **compte Google personnel**, comme une adresse Gmail. Un compte du travail est refusé.

**Ce que vous envoyez**, dans une conversation privée avec lui (Messages, WhatsApp…), jamais dans un groupe :

1. D'abord ce message, que vous pouvez recopier :
   > Je t'invite à Elenchos, le jeu dont je t'ai parlé. Touche le lien juste en dessous : le jeu s'ouvre dans Chrome, sans rien installer. S'il s'ouvre ailleurs, l'écran te dit quoi faire.
   >
   > Le jeu te demandera ton compte Google personnel, celui de ton adresse Gmail.
   >
   > Chaque soir à 18h, on découvre qui avait dit quoi, et un message te prévient. Quand le jeu te le propose, touche « Recevoir », puis « Autoriser ».
2. Juste après, dans la même conversation : dans Elenchos, **Le Cercle** › **+ Inviter** › **Envoyer une invitation**. Le message d'invitation du jeu part avec son lien. Ce lien ne sert qu'une fois, pendant 7 jours.

   Sur votre écran, une ligne dit « invite des proches qui en ont un » : c'est le texte de l'iPhone, il ne change pas. Invitez votre père quand même.

**Ce que votre père verra**, si vous l'aidez au téléphone :
1. Il touche le lien. Chrome ouvre le jeu. Si le jeu affiche « Ouvre cette page dans Chrome », le lien s'est ouvert ailleurs. Le jeu lui dit quoi faire :
   - dans sa messagerie : les trois points ⋮ en haut à droite, puis **Ouvrir dans Chrome** ▲ ;
   - si ce choix manque : **Copier le lien** ▲, puis le coller dans Chrome ;
   - dans un autre navigateur (Samsung Internet, Firefox…) : copier l'adresse de la page, puis la coller dans Chrome.

   Son invitation n'est pas perdue.
2. La carte d'accord : il la lit, puis touche **J'ai 15 ans ou plus, j'accepte**.
3. Trois textes : à chacun, il répond, puis devine votre réponse.
4. **Créer mon compte** : un pseudo, puis **Continuer avec Google**. La page de Google s'ouvre ; il choisit son compte, puis **Continuer** ▲. Il revient dans le jeu, et entre dans votre cercle.
5. Le texte du jour, puis le bloc « Le message de 18h ». Il touche **Recevoir le message de 18h**. Son téléphone lui demande s'il autorise les notifications ▲ : il touche **Autoriser** ▲. Si rien ne s'affiche, le jeu lui dit où toucher : dans Chrome, l'icône à gauche de l'adresse, puis Notifications. Si la demande disparaît sans qu'il ait répondu, le bouton revient : il le touche de nouveau. Si le bloc dit « Ici, le message de 18h ne peut pas arriver », il continue de jouer et ouvre le jeu après 18h. Écrivez-le-moi le soir même : dans Chrome, c'est à corriger de notre côté.

   Plus tard, ouvert depuis l'icône Elenchos de l'écran d'accueil (étape 6), le jeu n'a pas de barre d'adresse. Il donne alors un autre chemin : garder le doigt sur l'icône Elenchos, toucher ⓘ, puis Notifications.
6. À la fin de sa première révélation, le jeu lui propose une fois d'ajouter Elenchos à son écran d'accueil. Il touche **Ajouter**, puis confirme dans la fenêtre de Chrome ▲.

Si son lien dit qu'il a déjà servi ou qu'il ne marche plus, envoyez-lui-en un autre : **Le Cercle** › **+ Inviter** › **Envoyer une autre invitation**.

### Étape 8. Ses trois premiers soirs (2 minutes par soir)

Personne n'a encore essayé cette version sur un vrai téléphone Android : celui de votre père est le premier.

**Vers 18h05, chez Scalingo, onglet Logs ▲ :**
- une ligne qui contient « creneau web » et « "statut":201 » : le message est parti vers Chrome ;
- puis une ligne « soir web fini » avec « "nombre":1 ».

Si votre père a accepté le message entre 18h et 18h30, ces lignes viennent quelques secondes après son accord, et non vers 18h05. S'il l'a accepté après 18h30, rien ne part ce soir-là : regardez à partir du lendemain.

**Puis posez-lui ces questions, chacune à son soir :**

| # | Quand | La question |
|---|---|---|
| 1 | Le premier soir | « Quand tu as touché le lien, le jeu s'est-il ouvert tout de suite, ou t'a-t-il d'abord demandé d'ouvrir Chrome ? Si oui, y es-tu arrivé seul ? » |
| 2 | Le premier soir | « Quand tu as touché « Recevoir le message de 18h », qu'est-ce qui s'est affiché ? Et qu'a dit le jeu juste après ? » |
| 3 | Chaque soir | « Le message de 18h est-il arrivé, et vers quelle heure ? En le touchant, es-tu tombé sur la révélation ? » |
| 4 | Le deuxième soir | « Le lendemain, comment as-tu rouvert le jeu ? Tout seul ? » |
| 5 | Le troisième soir | « As-tu eu du mal à lire ou à toucher quelque chose ? Où ? » |

Chaque soir, écrivez-moi ses réponses, avec le numéro de la question. La première fois, ajoutez la marque de son téléphone, la messagerie par laquelle vous avez envoyé le lien et, si vous le savez, s'il a agrandi les caractères. Si vous l'avez aidé au téléphone, écrivez aussi ce que vous avez vu. Jamais son pseudo, ni rien de ce que montre le jeu : ni ses réponses, ni celles du cercle.

Si le message n'arrive pas, il ouvre le jeu de lui-même après 18h : la révélation l'attend. Écrivez-le-moi.

### Si quelque chose ne va pas, le soir

| Ce que vous voyez | Ce que vous faites |
|---|---|
| Vers 18h05, aucune ligne ne contient « creneau web » | Son téléphone n'est pas abonné au message. Qu'il ouvre le jeu : s'il voit le bloc « Le message de 18h », il touche **Recevoir le message de 18h**. S'il lit « Ici, le message de 18h ne peut pas arriver », écrivez-le-moi. |
| Un soir, la ligne « creneau web » montre un autre nombre que 201 après « statut » | Écrivez-moi ce nombre, rien d'autre. |
| Un soir, une ligne dit « abonnement web retire » | Chrome a oublié son accord. Qu'il rouvre le jeu et touche de nouveau **Recevoir le message de 18h**. |

*Renvois : la vidéo, `docs/etape-6/pas-a-pas-app-store.md`, partie 3 ; la liste des étapes, `docs/etape-6/prochaines-etapes-famille-2.md` ; D-094, D-098, D-099.*

## Pour l'équipe : d'où viennent les gestes

- **Les clés, sans que l'équipe les voie.** La page `/preparer-message` est servie par le serveur du jeu, seulement réglage allumé et tant que les deux clés ne sont pas lues (`src/serveur/porte-web.ts`). Elle tire la paire dans le navigateur du porteur, par WebCrypto (`src/serveur/preparer-message.ts`). Sa règle de chargement interdit tout échange (`connect-src 'none'`, `form-action 'none'`) : rien ne part, ni au serveur ni à l'équipe. C'est le même chemin que la page `/preparer` des trois clés du serveur, que le porteur connaît. Écartés : `scalingo run` (il faut installer l'outil de Scalingo sous Windows, et la clé privée s'afficherait dans PowerShell, après être passée par une machine de Scalingo) ; `node outils/cles-message-web.ts` (il faut Node sur le PC).
- **Les lignes du journal**, vérifiées dans le code : `{"evenement":"demarrage","detail":"porte web","nombre":0|1}` (`principal.ts`) ; `reglages incomplets` avec `VAPID_CLE_PUBLIQUE`, `VAPID_CLE_PRIVEE` (`config.ts`) ; `porte web impossible` avec `erreur` ; le soir, `creneau web` avec `statut`, `abonnement web retire`, `soir web fini` avec `nombre` (`planificateur.ts`). Aucune valeur de clé n'est écrite (test « C9, règle 0 » de `tests/socle/porte-web.test.ts`). Le premier soir (étape 8) : de 18h à 18h30, le planificateur relance la file web toutes les 15 secondes, et elle prend chaque abonnement qui n'a pas encore son envoi du soir (`creneauDuSoir`, `lancerLeWeb`, `abonnementsWebSansEnvoi`) ; un accord donné dans ce créneau reçoit donc le message le soir même, quelques secondes après ; après 18h30, plus rien ne part avant le lendemain (`RATTRAPAGE_MS`).
- **Les mots d'Elenchos** viennent de `web/textes-web.js` (les mots du navigateur, hors de ce que l'application embarque), de `public/textes/accueil.js`, `compte.js`, `repondre.js`, `cercles.js`, `entree.js`, et de la page des clés (`src/serveur/preparer-message.ts`, alignée sur ce guide). `/jouer/` sur un ordinateur : `WEB.appareil` ; sur Android hors de Chrome : `WEB.horsDeChrome`, mots d'UX (`docs/etape-6/rapports/porte-web-hors-chrome-ux.md`), en deux variantes : `messagerie` puis `secours`, et `navigateur`. Les navigateurs reconnus : `web/natif-web.js`, `AUTRES_NAVIGATEURS`. Le garde-fou du message de 18h : `WEB.message.impossible`, mots d'UX (`docs/etape-6/rapports/porte-web-garde-fou-ux.md`, partie 1), dans le bloc du message et dans les Réglages ; sa marque (`elenchos.message-impossible`) ne porte que la version de la page (`elenchos-version-web`, l'empreinte de tout ce que la porte sert), et le jeu réessaie une fois à chaque nouvelle version. Le message au père et les cinq questions : mots d'UX (même rapport, partie 2, avec ce que chaque question apprend à l'équipe). L'accueil dans Chrome, sans « Créer mon cercle » : `ecrans/compte.js`, `basDeLAccueil`.
- **Les trois conditions bloquantes de Juridique avant l'accord du père** (`docs/etape-6/rapports/android-juridique.md`, « Ce qui bloque » ; D-094 point 3) : les deux lignes dans « Qui, durée, droits » sont présentes (`web/textes-web.js`, `n6` ; les mots de Juridique du 23 décembre, `docs/etape-6/rapports/porte-web-juridique-pere.md`) ; Google est au registre des prestataires (`docs/etape-6/sortie/registre.md`, R-G1 et R-G2) ; rien de Google n'est chargé avant un toucher (`web/natif-web.js` : la connexion est une navigation, après un toucher ; règle de chargement de la page, C1).
- **Des clés perdues ou changées** : la page se réabonne d'elle-même avec la nouvelle clé publique à la première ouverture (`web/natif-web.js`, `abonnement`), sans nouvel accord de Chrome.
- **Éteindre** : `VOIE_WEB` absent ou autre que `oui`, le serveur répond comme avant la porte web : mêmes routes, mêmes pages octet pour octet, mêmes en-têtes de sécurité, et un vrai démarrage qui ne dit rien du web (`tests/socle/porte-web-eteinte-sans-base.test.ts`, qui tourne aussi chez Scalingo avant chaque installation, et `tests/socle/porte-web-eteinte.test.ts`). Allumé, si une page ou un fichier de la porte ne peut pas se faire, le jeu démarre comme réglage éteint, avec « porte web impossible » au journal. Seule trace possible, une fois le père entré : son « Emporter mes données » liste aussi ses envois par Chrome.

## Limites et doutes

1. **Les écrans de Scalingo, de Windows et de Chrome n'ont pas été vus** : boutons d'ajout d'un réglage et de redémarrage, réglages du presse-papiers, demande d'accord de Chrome, fenêtre d'ajout à l'écran d'accueil, « Ouvrir dans Chrome ». Ils sont marqués ▲. Le message au père ne peut pas porter ce signe : son « Autoriser » est écrit de mémoire, et une possible seconde demande du téléphone n'a pas été vue non plus (UX).
2. **Rien n'a tourné sur un vrai Chrome pour Android, ni contre le vrai service de Google.** Les tests du serveur parlent à un faux service ; ceux du navigateur jouent dans Chromium sur un ordinateur. La forme des adresses d'abonnement de Chrome est écrite de mémoire : si elle a changé, l'abonnement est refusé, et aucun message ne part.
3. **Hors de Chrome.** Le jeu affiche « Ouvre cette page dans Chrome », sans rien échanger, dans les deux premiers de ces trois cas :
   - **la fenêtre d'une messagerie** (« ; wv) » dans l'agent du navigateur), où Google refuse la connexion : deux paragraphes, le menu ⋮, puis « Copier le lien » en secours ;
   - **un autre navigateur d'Android qui se nomme** : Firefox, Samsung Internet, Edge, Opera, Yandex, ceux de Xiaomi, de Huawei, d'Oppo et de Vivo, UC Browser, DuckDuckGo, Silk, QQ Browser. Firefox envoie ses messages par Mozilla, que le serveur refuse ; pour les autres, leur service d'envoi n'est pas vérifié, et leurs menus ne sont pas ceux que décrivent les mots du jeu ;
   - **un navigateur qui se dit Chrome (non observé à ce jour) mais dont l'abonnement n'est pas chez Google**. Le jeu s'en aperçoit quand le joueur accepte le message de 18h. Il retire l'abonnement, n'envoie rien au serveur et le dit dans le bloc du message. Le jeu reste jouable. Si le jeu se trompait dans un vrai Chrome, votre père jouerait sans message jusqu'à la version corrigée du jeu ; le message reviendrait ensuite seul. La question 2 de l'étape 8 est le seul témoin de cette erreur : le serveur n'en voit rien.

   Arrêter les autres navigateurs d'Android est un arbitrage d'équipe, inscrit au journal (D-099), à ratifier par le porteur, renversable ; à lui dire. Son point 2 est modifié : le jeu ne ferme plus sur « Ouvre cette page dans Chrome » dans le troisième cas.

   L'onglet de Chrome qu'ouvre Google Messages par-dessus la conversation est Chrome lui-même : il passe. Les noms des menus (« Ouvrir dans Chrome », « Copier le lien ») dépendent de la messagerie du père ; ils ne sont pas vérifiés. Une messagerie ou un navigateur qui cacherait son nom ne serait pas reconnu : le père verrait alors le refus de Google à la connexion.
4. **Le presse-papiers** : si la synchronisation de Windows était allumée pendant le copier-coller, la clé privée est déjà partie vers le compte Microsoft du porteur. Le guide fait vérifier avant. Avec cette clé seule, on ne peut rien envoyer : il faut aussi les adresses d'abonnement des navigateurs, qui sont dans la base.
5. **Le fichier texte non chiffré, avec une copie sur une clé USB**, reprend la consigne donnée pour les clés Apple et celles du serveur. Ce n'est pas le niveau d'un gestionnaire de mots de passe. Pour ces deux clés-ci, la perte est sans gravité (point 4 de « Pour l'équipe »).
6. **Allumer le réglage change aussi l'aperçu du lien pour les iPhone** : il perd « sur iPhone ». Sur un ordinateur, la page d'invitation dit alors « Elenchos se joue sur un téléphone. », sans « tu ne peux pas jouer ». Si un relecteur d'Apple ouvre un lien d'invitation sur un Mac pendant sa relecture, il lira ces mots, qui ne nomment pas Android. À trancher avant l'« allez-y » : allumer avant l'envoi à Apple, ou après sa réponse ; jamais entre les deux.
7. **Deux redémarrages** sont nécessaires : la page des clés n'existe que réglage allumé. Entre les deux, quelques minutes, la version navigateur est ouverte sans message.
8. **Maj+Fin et le retour à la ligne** : la ligne de la clé publique fait 106 signes. Si le Bloc-notes la coupe à l'écran, Maj+Fin s'arrête à la coupure. Le guide le fait vérifier, puis comparer les quatre derniers signes ; une clé tronquée est refusée au démarrage (« "nombre":0 »), sans autre dégât.
9. **Le domaine** : si le jeu passe un jour à elenchos.fr, le père refait trois gestes : se reconnecter avec Google, redonner l'accord pour le message, remettre l'icône.
10. **La notification s'affiche sans l'icône du jeu** : la règle de chargement du service worker interdit toute image. Choix à confirmer avec UX.
11. **La porte web tient à l'écran, pas au serveur.** Une demande faite à la main depuis un navigateur, sans l'en-tête que la page envoie, est servie comme l'application : quelqu'un d'habile pourrait y créer un cercle sans invitation. Aucune parade simple n'existe, l'origine se falsifiant aussi ; les limites de débit de la création bornent l'abus. À dire tel quel à Juridique (revue de la fusion, constat 5).
12. **Les envois par Chrome partagent les connexions à la base des envois d'Apple** (2 connexions, pour 16 envois en parallèle). Sans effet pour un seul joueur dans Chrome ; à revoir si la version navigateur grandit (revue de la fusion, constat 11).
13. **Pas de bouton « Ouvrir dans Chrome » pour l'instant.** Pour ce public, un bouton vaudrait mieux que des mots, mais certaines fenêtres de messagerie bloqueraient l'ouverture directe de Chrome (hypothèse d'UX), et un bouton qui ne fait rien est pire que pas de bouton. À essayer sur le téléphone du père, avec sa vraie messagerie, avant de le construire (UX).
14. **« Pour changer d'avis », depuis l'icône de l'écran d'accueil.** Ouvert depuis l'icône, le jeu n'a pas de barre d'adresse. Il choisit donc sa phrase selon la fenêtre (24 décembre 2026) :
    - dans un onglet de Chrome : « touche l'icône à gauche de l'adresse, puis Notifications », comme avant, même une fois l'icône posée ;
    - dans la fenêtre de l'icône : « garde le doigt sur l'icône Elenchos, touche ⓘ, puis Notifications ». Pour la lecture d'écran, ⓘ se lit « Infos sur l'appli ».

    Les mots sont d'UX, relus par le Vérificateur (`docs/etape-6/rapports/message-18h-depuis-l-icone-ux.md`). Le chemin de l'icône vient d'une lecture du code de Chromium (`docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md`). Il est vrai sur Android 13 et suivants. Sur Android 10 à 12, l'interrupteur est celui de Chrome : rien n'est construit pour ces versions tant qu'on ne connaît pas celles des deux téléphones. Le signe ⓘ n'est pas dans la police du jeu : le téléphone le dessine avec la sienne (vu dans Chromium sur un ordinateur). À vérifier sur le téléphone du père : sa version d'Android ; si l'appui long sur l'icône montre ⓘ, puis Notifications ; si le jeu voit l'interrupteur rallumé.

## Décisions touchées

- **Une est touchée** : D-094 point 2 (« les mots de l'iPhone ne changent pas »). Allumé, l'aperçu du lien d'invitation perd « sur iPhone » pour tous, iPhone compris. Prévu dans `android-pere.md`, partie 3, mais à faire trancher par le porteur.
- **D-094**, point 5 : ce guide décrit les gestes promis (deux clés posées chez Scalingo, guidé ; la connexion avec Google vérifiée ; l'« allez-y » ; le lien envoyé au père). Point 2 : l'« allez-y » de la mise en ligne couvre aussi l'allumage du réglage, qui ouvre la version navigateur (relecture du code, limites). Point 3 : les trois choix d'équipe sont à ratifier avant la mise en ligne.
- **D-099** : les autres navigateurs d'Android sont arrêtés (écran « Ouvre cette page dans Chrome ») ; arbitrage d'équipe, à ratifier par le porteur, renversable. **Point 2, modifié** (avis d'UX, `docs/etape-6/rapports/porte-web-garde-fou-ux.md`) : le garde-fou du message de 18h ne ferme plus le jeu sur cet écran ; il retire l'abonnement et le dit dans le bloc du message, le jeu reste jouable, et la marque tombe à la version suivante du jeu, à « Me déconnecter » et à « Tout effacer ». Étape 7, étape 8 et limite 3 suivent ce point.
- **D-094**, point 2, à la lettre : les mots du navigateur vivent désormais dans `jeu/web/`, hors de ce que l'application embarque (revue de la fusion, constat 6). Aucun mot affiché ne reste dans l'application. Il y reste des commentaires et des noms de code qui nomment Chrome ou Android, jamais montrés.
- **D-048** : aucun agent ne voit la clé privée ; elle est tirée dans le navigateur du porteur.
- **D-075**, point 2, et **D-043**, point 2 : la règle des heures, suspendue jusqu'à la sortie, revient ensuite pour les redémarrages. La plage 17h30 à 18h30 est une prudence, comme dans la connexion avec Google.
- **D-098**, point 1 (qui modifie D-083 point 2) : la page « Si les données fuient » reste due avant la première invitation du père. D-078 est ratifié en entier (D-101 point 1). L'essai de la coupure, avant la première invitation du père, est suspendu, pas levé (D-101 point 2). Une coupure en un geste est en construction, et elle sera proposée au porteur. La vidéo n'est plus due avant le père. Elle reste due avant l'envoi à Apple (D-102 point 1, D-098 point 1 modifié).
- **D-057**, point 2 : sur l'adresse de Scalingo, le père refera trois gestes à l'arrivée du domaine (D-094, point 3).
- **D-082** : la forme du guide.
- **Hors journal** : `docs/etape-6/porte-web-cles-pas-a-pas.md` est remplacé par ce guide ; `jeu/CONTRAT.md`, C9, renvoie désormais ici.
