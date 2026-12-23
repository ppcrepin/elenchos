# Allumer le serveur : la démarche complète

*23 décembre 2026. L'orchestrateur, à la demande du porteur : « Peux-tu me faire la démarche dans son entier très précise ? ». Il avait installé Elenchos depuis TestFlight avant de poser les clés : l'application affiche « pas encore prêt », ce qui est normal. Ce texte reprend le pas-à-pas 5.2 et 5.3 (`docs/etape-6/pas-a-pas-etape1.md`), sans rien changer à ses gestes. Il ajoute :*
- *la date exacte ;*
- *la copie de secours dans un fichier texte, puisque le porteur n'a pas de gestionnaire de mots de passe. C'est la façon de faire qu'on lui a donnée pour les clés Apple (un fichier texte, puis une copie sur une clé USB) ;*
- *une façon sûre de copier une valeur.*

*Relu par le Vérificateur (`rapports/allumer-le-serveur-verification.md`, OK avec corrections, appliquées ; clarté 8/10 et 7/10). La date `2026-12-22` a été contrôlée avec le lot de textes en ligne (C26, C27 : OK). `2026-12-23` aussi, pour un début après 16h30. Les noms des boutons de Scalingo marqués ▲ sont donnés de mémoire.*

## Le message au porteur

> **Allumer le serveur, pas à pas**
>
> Comptez 15 minutes sur votre ordinateur, puis 10 minutes sur l'iPhone. Commencez avant 16h30, et finissez avant 18h. Si vous commencez plus tard, écrivez-moi d'abord : la date change.
>
> **Ce que vous allez faire.** Le jeu tourne sur un serveur, chez Scalingo. Pour démarrer, ce serveur a besoin de trois clés. Une page va les créer pour vous ; vous les copiez chez Scalingo, puis vous redémarrez le serveur.
>
> **Les « trois lignes ».** La page vous montrera trois lignes de texte, comme celles-ci (les vraies seront différentes) :
>
> ```
> SECRET_SESSION=q8Zk3V…
> CLE_REPONSES=Lm0x_T…
> CLE_IDENTITES=7Hd-pW…
> ```
>
> - Avant le signe « = », il y a le nom du réglage.
> - Après le « = », il y a la clé elle-même : une suite d'environ 43 lettres, chiffres, tirets et soulignés.
> - Ces trois lignes sont la seule chose à copier-coller.
>
> **Avant de commencer**, ouvrez deux choses sur votre ordinateur :
> - Scalingo, sur votre application Elenchos ;
> - le Bloc-notes : menu **Démarrer**, tapez « Bloc-notes ».
>
> **Étape 1. La date (2 minutes)**
> 1. Chez Scalingo, ouvrez l'onglet **Environment**.
> 2. Trouvez la ligne `PREMIER_JOUR`. Elle vaut sans doute `2026-12-21`. Quelle que soit sa valeur, remplacez-la par `2026-12-22`, puis enregistrez.
> 3. Ne redémarrez pas encore.
>
> **Étape 2. Créer les trois clés (2 minutes)**
> 1. Dans un nouvel onglet, ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer`. Si votre application Scalingo porte un autre nom, remplacez « elenchos » par ce nom.
> 2. La page « Préparer le serveur » s'affiche. Cliquez sur **Créer les trois clés**. Les trois lignes apparaissent.
> 3. Cliquez sur **Copier les trois lignes**. Le bouton affiche alors « Copié ».
>    - S'il affiche un autre message, sélectionnez les trois lignes avec la souris, puis appuyez sur **Ctrl+C**.
> 4. Gardez cet onglet ouvert, et **ne le rechargez pas** : la page créerait d'autres clés.
> 5. La page parle d'un « gestionnaire de mots de passe ». Vous n'en avez pas : le fichier de l'étape 3 le remplace. Suivez ce message, pas la liste de la page.
>
> **Étape 3. La copie de secours (2 minutes)**
> 1. Dans le Bloc-notes, appuyez sur **Ctrl+V** : les trois lignes apparaissent.
> 2. Cliquez sur **Fichier**, puis **Enregistrer sous**. Choisissez le dossier où vous gardez vos fichiers des clés Apple. Ce ne doit être ni un dossier partagé, ni un dossier envoyé dans le nuage, comme OneDrive.
> 3. Nommez le fichier « elenchos-serveur.txt », puis cliquez sur **Enregistrer**.
> 4. Laissez le Bloc-notes ouvert : vous vous en servirez à l'étape 4.
>
> Ce fichier est votre seule copie. Sans ces clés, les réponses des joueurs deviennent illisibles. Ce soir, copiez-le aussi sur votre clé USB, et rangez la clé chez vous.
>
> **Étape 4. Donner les clés au serveur (3 minutes)**
>
> Revenez chez Scalingo, sur l'onglet **Environment**, et ajoutez les trois réglages, un par un.
> 1. Cliquez sur le bouton qui ajoute un réglage (« Add variable », ou un « + » ▲). Deux cases apparaissent : le nom et la valeur.
> 2. Dans la case du nom, tapez `SECRET_SESSION`.
> 3. Pour la valeur, passez au Bloc-notes :
>    - cliquez juste après le « = » de la première ligne ;
>    - appuyez sur **Maj+Fin** : la fin de la ligne se sélectionne, et seulement elle ;
>    - appuyez sur **Ctrl+C**.
> 4. Revenez chez Scalingo, cliquez dans la case de la valeur, appuyez sur **Ctrl+V**, puis validez ce réglage.
> 5. Faites de même pour `CLE_REPONSES`, avec la deuxième ligne, puis pour `CLE_IDENTITES`, avec la troisième.
> 6. Enregistrez, si Scalingo vous le demande.
> 7. Vérifiez la liste : `SECRET_SESSION`, `CLE_REPONSES` et `CLE_IDENTITES` y sont, et `PREMIER_JOUR` vaut `2026-12-22`.
> 8. Pour chacune des trois clés, comparez les quatre derniers signes chez Scalingo et dans le Bloc-notes, sur la ligne du même nom ▲. S'ils diffèrent, supprimez ce réglage et refaites-le. Si Scalingo cache les valeurs, passez ce point.
>
> Fermez ensuite le Bloc-notes. S'il vous demande d'enregistrer, choisissez **Ne pas enregistrer** : votre fichier est déjà bon.
>
> **Étape 5. Redémarrer (1 minute)**
>
> Cliquez sur le bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'au démarrage : enregistrer ne suffit pas. Si Scalingo vous propose lui-même de redémarrer, acceptez : cela revient au même.
>
> **Étape 6. Vérifier que le serveur a démarré (3 minutes)**
>
> Attendez deux minutes, puis ouvrez l'onglet **Logs** de l'application. Cherchez la dernière ligne qui contient le mot « demarrage ». Elle doit aussi contenir le mot **« pret »**.
> - Deux lignes « reglages incomplets » sont normales : l'une nomme `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT`, l'autre `LIEN_APP_STORE`.
> - Si vous voyez `{"evenement":"erreur","erreur":"42501"}`, c'est un cas que nous avions prévu, et rien n'est perdu.
>   1. Dans **Environment**, ajoutez le réglage `MODE_ROLES` avec la valeur `repli`.
>   2. Enregistrez, puis redémarrez.
>   3. Dans **Logs**, vous devez voir « repli », puis « pret ».
>   4. Écrivez-moi : « 42501 : repli, puis pret ».
> - Si une ligne « reglages incomplets » nomme autre chose que ces trois réglages, écrivez-moi ce nom, sans sa valeur.
> - Si la dernière ligne « demarrage » ne contient pas « pret », ou si une ligne dit « textes refuses » ou « cles changees », écrivez-moi les mots de cette ligne. Faites de même pour tout autre code d'erreur, ou si rien n'arrive au bout de dix minutes. Pas de capture d'écran, et **ne créez pas d'autres clés**.
>
> Une fois « pret » vu, revenez à l'onglet de l'étape 2, et rechargez-le : la page « Préparer le serveur » ne doit plus s'afficher. Si elle s'affiche encore, **ne créez pas d'autres clés** : écrivez-moi.
>
> **Étape 7. La page publique (1 minute)**
>
> Ouvrez `https://elenchos.osc-fr1.scalingo.io/confidentialite`. La page « Qui, durée, droits » doit s'afficher, avec votre prénom et votre adresse de contact. Si elle affiche « Service indisponible. », écrivez-moi.
>
> **Étape 8. Sur l'iPhone (10 minutes, avant 18h)**
> 1. Rouvrez Elenchos. S'il affiche encore « pas encore prêt », touchez **Réessayer**.
> 2. Touchez **Créer mon cercle**. Ne touchez pas « J'ai déjà un compte » : votre compte n'existe pas encore.
> 3. Elenchos vous guide :
>    - vous lisez puis acceptez la carte d'accord ;
>    - vous répondez à trois textes ;
>    - vous choisissez votre pseudo ;
>    - vous créez votre compte avec **Continuer avec Apple**. L'écran dit « pas celui du travail ou de l'école » : cela ne vous concerne pas, continuez. Si la fenêtre d'Apple refuse, n'insistez pas, et écrivez-moi ses mots ;
>    - vous nommez votre cercle.
> 4. Répondez au texte du jour avant 18h. Sa révélation aura lieu demain soir, le 24, à 18h. Si 18h passe, rien n'est cassé : vous répondrez au texte suivant, et votre première révélation aura lieu le 25.
> 5. Touchez **Recevoir le message de 18h**, puis **Autoriser**.
> 6. Pour finir : **Moi**, puis **Réglages**, puis **Signaler un problème**. La feuille doit montrer votre adresse de contact.
>
> **Les clés ne changent jamais.** Si un jour la page « Préparer le serveur » s'affiche de nouveau, n'en créez pas d'autres : écrivez-moi. Ne m'envoyez jamais les clés, ni une capture de la page « Préparer le serveur », de l'onglet **Environment** ou de votre fichier.
>
> *Renvoi : `docs/etape-6/pas-a-pas-etape1.md`, étapes 5.2 et 5.3.*

## La réponse sur Chrome

*Le porteur, pendant ce temps : « est-ce que du coup l'application fonctionne également sur Chrome ? Comme ça je pourrais faire jouer mon père dans le cercle avec nous. » Sources : `prochaines-etapes-famille.md` (étape 6), D-094, `rapports/porte-web-revue-code.md`.*

> **Et votre père, dans Chrome ?**
>
> Oui, c'est prévu : votre père jouera dans Chrome, sur son téléphone Android, dans le même cercle que vous. Mais pas encore aujourd'hui.
>
> La version pour Chrome est écrite, et tous ses tests passent. Sa relecture du code est faite, et ses deux corrections aussi. Il reste cinq choses avant qu'il puisse entrer :
> - **Moi** : faire relire les textes de cette version, puis vous envoyer son pas-à-pas.
> - **Vous** : poser chez Scalingo deux clés et le réglage qui allume cette version ; je vous guiderai pas à pas. Puis répondre à une question sur trois choix que j'ai faits pour elle, et me donner votre « allez-y » pour la mettre en ligne.
> - **Vous** : faire la connexion avec Google, 25 à 40 minutes. Votre père entrera avec son compte Google personnel.
> - **Vous** : faire ce qui est prévu avant la toute première invitation : la vidéo pour Apple, la lecture de la page « Si les données fuient », et l'essai d'arrêt du jeu. Cela vaut pour lui comme pour vos proches sur iPhone.
> - **Vous** : lui envoyer son invitation. Dans Chrome, on n'entre que par invitation.
>
> Il n'aura pas besoin d'attendre la relecture d'Apple : il pourrait donc jouer avant vos proches sur iPhone. Personne n'a encore essayé cette version sur un vrai téléphone Android : le sien sera le premier. Il se peut donc qu'une correction soit nécessaire après son premier soir.

## Limites et doutes

1. **Les noms des boutons de Scalingo** (ajouter un réglage, Restart) sont donnés de mémoire. Le pas-à-pas les marquait déjà ▲.
2. **Le réglage un par un** est préféré à l'ajout en bloc. L'ajout en bloc montre tous les réglages dans une seule zone de texte. Une fausse manœuvre pourrait alors abîmer une clé Apple déjà posée.
3. **« Maj+Fin »** sélectionne jusqu'au bout de la ligne dans le Bloc-notes, mais aussi une espace en trop, si le collage en a laissé une. La page n'en écrit pas.
4. **Le texte du jour se ferme à 18h aujourd'hui** (le rang 1 a ouvert le 22 à 18h). Après 18h, le porteur verra le texte du rang 2, et la première révélation aura lieu le 25.
5. **Le porteur n'a pas de gestionnaire de mots de passe.** Le fichier texte non chiffré, avec une copie sur une clé USB, reprend la consigne donnée pour les clés Apple. Ce n'est pas le niveau d'un gestionnaire. À reprendre avec Juridique avant l'ouverture large.
