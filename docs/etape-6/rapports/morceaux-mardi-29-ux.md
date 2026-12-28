<!-- UX, les morceaux des tâches 1 à 4 du mardi 29, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les morceaux des tâches 1 à 4 du mardi 29 : UX

Tous les morceaux sont écrits pour le PC personnel (Windows, Chrome). Chaque adresse et chaque ligne de commande est à copier-coller, jamais à taper. Le signe ▲ marque un mot d'écran que je n'ai pas pu vérifier. Les mots du jeu et ceux des outils viennent des guides relus. Les mots des quatre images, je les ai lus sur les images elles-mêmes.

---

## 1. Les morceaux

### Tâche 1 : le lien pour la personne d'Apple

**Morceau 1.1, à envoyer après « Je commence. »**

> **Cherchez l'outil de Scalingo** (2 minutes, sur votre PC personnel)
>
> L'outil de Scalingo est un petit programme, `scalingo.exe`. C'est lui qui fabrique le lien. Il est peut-être déjà sur ce PC.
>
> 1. Ouvrez l'Explorateur de fichiers : appuyez en même temps sur la touche Windows et sur E.
> 2. Dans la colonne de gauche, cliquez sur **Téléchargements**. Cherchez un dossier dont le nom commence par `scalingo` ▲. Ouvrez-le, puis ouvrez les dossiers qu'il contient, jusqu'à voir `scalingo.exe`. Windows l'affiche peut-être sans « .exe » ▲.
> 3. Vous ne le voyez pas ? Cliquez dans la case de recherche, en haut à droite de la fenêtre ▲. Collez `scalingo.exe`, puis appuyez sur Entrée. S'il apparaît, faites un clic droit dessus, puis **Ouvrir l'emplacement du fichier** ▲. Un fichier compressé `.zip` ne compte pas.
>
> Si vous le voyez, gardez cette fenêtre ouverte.
>
> Écrivez-nous seulement : « Je le trouve. » ou « Je ne le trouve pas. »
>
> ▲ : un mot d'écran que nous n'avons pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

**Morceau 1.2, seulement après « Je ne le trouve pas. »**

> **Installer l'outil de Scalingo** (10 minutes, sur votre PC personnel)
>
> 1. Copiez cette adresse, collez-la dans la barre d'adresse de Chrome, puis appuyez sur Entrée :
>    `https://cli-dl.scalingo.com/release/scalingo_latest_windows_amd64.zip`
>    Un fichier se télécharge. C'est l'outil de Scalingo pour Windows.
> 2. Ouvrez l'Explorateur de fichiers (touche Windows + E), puis **Téléchargements**. Faites un clic droit sur ce fichier, puis **Extraire tout…** ▲, puis **Extraire** ▲.
> 3. Ouvrez le dossier qui vient d'apparaître, puis les dossiers qu'il contient, jusqu'à voir `scalingo.exe`. Windows l'affiche peut-être sans « .exe » ▲. Gardez cette fenêtre ouverte.
>
> Écrivez-nous alors : « Je le trouve. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

**Morceau 1.3, après « Je le trouve. »**

> **Le lien pour la personne d'Apple** (5 minutes, sur votre PC personnel)
>
> La personne d'Apple qui relit le jeu a besoin de ce lien. Il lui ouvre un cercle de démonstration, dont les membres et les réponses sont inventés. Elle n'entre jamais dans votre cercle.
>
> **Ce que ça coûte.** Une commande chez Scalingo, d'environ une minute. C'est 0 € pendant l'essai gratuit, moins d'un centime après. Vous avez donné votre accord.
>
> **Ne nous envoyez jamais** le lien, ni une capture où il se voit : la fenêtre PowerShell, ou l'onglet **Activity** de Scalingo. Ni vos mots de passe, ni vos codes.
>
> **Pour coller une ligne dans PowerShell** : copiez-la dans ce message, puis faites un clic droit dans la fenêtre PowerShell, ou Ctrl+V ▲.
>
> Ayez sous la main votre mot de passe de Scalingo et votre application de codes. Pas entre 17h30 et 18h30.
>
> 1. Dans la fenêtre où vous voyez `scalingo.exe`, cliquez dans la barre d'adresse, tout en haut. Écrivez `powershell` à la place du chemin, puis appuyez sur Entrée. Une fenêtre de commandes s'ouvre ▲ : c'est PowerShell.
> 2. Collez cette ligne, puis Entrée :
>    `.\scalingo.exe --version`
>    Une ligne avec un numéro de version s'affiche ▲. Si Windows demande une confirmation ▲, acceptez : c'est bien l'outil de Scalingo.
> 3. Collez cette ligne, puis Entrée :
>    `.\scalingo.exe login --password-only`
>    L'outil pose trois questions ▲. Tapez votre e-mail de Scalingo, puis votre mot de passe, puis le code à six chiffres. Appuyez sur Entrée après chacun. Rien ne s'affiche pendant que vous tapez le mot de passe : c'est normal. Vous devez lire « Hello », suivi de votre nom ▲.
> 4. Collez cette ligne, guillemets compris, puis Entrée :
>    `.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts"`
>    Quelques lignes de Scalingo défilent ▲. Au bout d'une minute environ, vous lisez : « Le lien de relecture, valable 30 jours, pour la personne d’Apple qui relit le jeu : ». Le lien est sur la ligne suivante. Il commence par `https://elenchos.osc-fr1.scalingo.io/invitation#lien=`, suivi de 43 signes. Il ne s'affiche qu'une fois.
> 5. Sélectionnez le lien en entier avec la souris : il peut déborder sur deux lignes. Puis faites Ctrl+C ▲.
> 6. Écrivez-vous un e-mail, avec pour objet « Elenchos : lien du relecteur ». Collez-y le lien. Avant d'envoyer, regardez-le : il doit tenir d'un seul tenant et commencer par `https://`. S'il est coupé en deux, effacez la coupure. Envoyez, et gardez cet e-mail un mois : il servira pour la vidéo.
> 7. Revenez dans PowerShell. Collez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre PowerShell. Gardez la fenêtre du dossier, elle servira à la tâche suivante.
>
> **Ne touchez pas ce lien sur votre iPhone.** Votre compte y est ouvert. Or le lien ne s'ouvre qu'à quelqu'un qui n'a pas de compte. Nous vous dirons quand vous en servir.
>
> **Si ça bloque**
> - Le geste 4 reste figé plus de trois minutes, ou finit par « timeout » ▲. Fermez PowerShell et passez sur le partage de connexion de votre iPhone. Refaites ensuite les gestes 1 à 7. Si ça bloque encore, écrivez-nous avant un troisième essai.
> - La commande finit sans lien, ou le lien ne commence pas par `https://elenchos.osc-fr1.scalingo.io/`. Ne vous en servez pas, et écrivez-le-nous.
> - Votre mot de passe ou votre code est refusé : refaites le geste 3.
> - Vous lisez « L’outil n’a pas pu faire ce geste. », ou une phrase qui commence par « Il manque la base ». Arrêtez-vous, et recopiez-nous ces mots.
> - Le lien s'est perdu. Scalingo en garde une copie dans l'onglet **Activity** ▲ de votre application. Sinon, refaites les gestes 1 à 7 : cela fabrique un nouveau lien, au même prix. Votre accord couvre une reprise. Au-delà, écrivez-nous d'abord.
>
> Quand c'est fait, écrivez-nous seulement : « Lien fait. » Jamais le lien lui-même.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien.

### Tâche 2 : le lien pour couper le jeu

**Morceau 2, après « Lien fait. »** La page « Si les données fuient » est jointe au message.

> **Le lien pour couper le jeu** (10 minutes : sur votre PC personnel, puis sur votre iPhone)
>
> Ce lien ne sert que si les données fuient. Ce jour-là, vous touchez le lien, puis « Couper le jeu maintenant ». Aujourd'hui, vous le fabriquez seulement : rien ne se coupe.
>
> **Ce que ça coûte.** Une commande chez Scalingo, d'environ une minute. C'est 0 € pendant l'essai gratuit, moins d'un centime après. Vous avez donné votre accord.
>
> **Ce que vous ne faites jamais** : transférer cet e-mail, nous envoyer le lien, ou une capture où il se voit. Qui a le lien peut couper le jeu, et le rouvrir.
>
> Pour coller une ligne dans PowerShell : clic droit dans la fenêtre, ou Ctrl+V ▲. Pas entre 17h30 et 18h30.
>
> 1. Ouvrez la fenêtre du dossier où se trouve `scalingo.exe`. Si vous l'avez fermée : Explorateur de fichiers, **Téléchargements**, le dossier qui commence par `scalingo`, puis ses dossiers. Cliquez dans la barre d'adresse, écrivez `powershell` à la place du chemin, puis appuyez sur Entrée.
> 2. Collez `.\scalingo.exe login --password-only`, puis Entrée. Répondez aux trois questions : votre e-mail de Scalingo, votre mot de passe, puis le code à six chiffres. Vous devez lire « Hello », suivi de votre nom ▲.
> 3. Collez cette ligne, guillemets compris, puis Entrée :
>    `.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-coupure.ts"`
>    Au bout d'une minute environ, les trois dernières lignes doivent être :
>    « Le lien pour couper Elenchos, à vous envoyer par e-mail : »
>    puis le lien, qui commence par `https://elenchos.osc-fr1.scalingo.io/coupure#`, suivi de 43 signes,
>    puis « Lien prêt. Le jeu est ouvert. »
> 4. Sélectionnez le lien en entier avec la souris, puis faites Ctrl+C ▲. Gardez PowerShell ouvert jusqu'au geste 7.
> 5. Écrivez-vous un e-mail, à une adresse que vous lisez sur votre iPhone et sur votre PC. Mettez pour objet « Couper Elenchos ». Collez-y le lien, d'un seul tenant, sans espace. Envoyez-le, et gardez cet e-mail.
> 6. **Sur votre iPhone (10 secondes).** Cherchez « Couper Elenchos » dans votre messagerie. Ouvrez l'e-mail et touchez le lien. La page dit d'abord « Un instant… », pendant 15 secondes au plus. Puis elle doit dire « Le jeu est ouvert. » Ne touchez à rien sur la page, et fermez son onglet.
> 7. Revenez dans PowerShell. Collez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.
> 8. Ouvrez la page « Si les données fuient », jointe à ce message. Lisez-la une fois, au calme. Lisez surtout la partie 2, la page d'urgence : le reste sert de référence. Gardez-la à portée de main.
>
> **Si ça bloque**
> - La page de l'iPhone dit « Ce lien n'a pas marché. ». Vérifiez votre connexion, puis touchez de nouveau le lien de l'e-mail. Si elle le redit, elle ajoute « coupez par Scalingo, avec l'équipe ». Ce n'est pas pour aujourd'hui : cette phrase vaut pour une fuite. Refaites les gestes 4 et 5 avec le lien encore affiché dans PowerShell, puis le geste 6 avec le nouvel e-mail. Effacez ensuite le premier e-mail. Si la page le dit toujours, écrivez-nous ces mots, sans le lien.
> - Vous avez touché « Couper le jeu maintenant » par erreur. La page dit « Le jeu est coupé depuis », suivi de l'heure, puis « Rouvrez seulement avec l'équipe ». Sans fuite, vous pouvez rouvrir seul. Touchez « Rouvrir le jeu », puis « Oui, rouvrir le jeu ». La page redit « Le jeu est ouvert. » Écrivez-le-nous ensuite.
> - PowerShell affiche une phrase qui commence par « L’outil n’a pas pu faire ce geste. », ou par « Il manque la base ». Arrêtez-vous, et recopiez-nous ces mots.
> - Le lien a pu partir ailleurs, ou vous l'avez perdu. Refaites les gestes 1 à 7, à une heure permise : un nouveau lien est fabriqué, et l'ancien ne marche plus. Effacez ensuite l'ancien e-mail. Votre accord couvre une reprise. Au-delà, écrivez-nous d'abord.
> - Autre chose : recopiez-nous les mots de la fenêtre, sans mot de passe, ni code, ni lien.
>
> Quand c'est fait, écrivez-nous seulement : « Lien de coupure fait. Page des fuites relue. » Jamais le lien lui-même.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien.

### Tâche 3 : un coup d'œil chez Scalingo

**Morceau 3.1, après « Lien de coupure fait. Page des fuites relue. »**

> **Un coup d'œil chez Scalingo** (5 minutes, sur votre PC personnel)
>
> Vous regardez deux réglages. Dans ce morceau, vous ne changez rien. Le matin, et jamais entre 17h30 et 18h30.
>
> Ne nous envoyez jamais une capture de Scalingo, ni la valeur d'un réglage.
>
> 1. Copiez cette adresse, collez-la dans Chrome, puis appuyez sur Entrée :
>    `https://dashboard.scalingo.com`
>    Connectez-vous, puis ouvrez votre application `elenchos`.
> 2. Ouvrez l'onglet **Settings** ▲, puis **Public Routing** ▲.
> 3. Cherchez l'option des journaux du routeur, en anglais **Router logs** ▲. Elle doit être éteinte. Un bouton qui propose de l'allumer (« Enable » ▲) veut dire qu'elle est éteinte. N'y touchez pas.
>    - Elle est allumée : arrêtez-vous. Écrivez-nous seulement « Les journaux du routeur sont allumés. » Nous vous guiderons.
>    - Vous ne la trouvez pas : arrêtez-vous. Écrivez-nous seulement « Je ne trouve pas l'option. » Nous vous guiderons.
> 4. Ouvrez l'onglet **Environment** ▲ : c'est la liste des réglages du jeu.
> 5. Faites Ctrl+F. Collez `COMPTE_PORTEUR`, puis appuyez sur Entrée. S'il n'est pas dans la liste, la barre de recherche de Chrome affiche `0/0` ▲.
>    - Lisez le début du nom. Celui que vous cherchez commence par COMPTE : `COMPTE_PORTEUR`.
>    - `ALERTE_PORTEUR` est un autre réglage, celui de l'alerte. Il commence par ALERTE. Laissez-le tel quel, qu'il soit là ou non, même à moitié écrit : il ne gêne rien.
>    - Ne touchez à aucune ligne.
> 6. Une question. Depuis lundi matin, avez-vous remis chez Scalingo une ancienne version du jeu ? Si vous ne l'avez pas fait vous-même, la réponse est non.
>
> Copiez cette phrase. Changez seulement ce qui n'est pas vrai pour vous : « absent » devient « présent », « non » devient « oui ».
> « Journaux du routeur : éteints. COMPTE_PORTEUR : absent. Ancienne version remise : non. »
>
> Si vous écrivez « présent », restez sur l'onglet **Environment** : nous vous envoyons tout de suite les gestes pour le retirer.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans valeur et sans capture.

**Morceau 3.2, seulement après « COMPTE_PORTEUR : présent »**

> **Retirer `COMPTE_PORTEUR`** (10 minutes, sur votre PC personnel, puis sur votre iPhone)
>
> **Ce que fait ce réglage.** Il servait au tout début, quand le jeu n'avait encore aucun compte : il ouvrait le vôtre à votre première connexion avec Apple. Aujourd'hui, il n'a plus d'effet. Il doit pourtant partir avant l'envoi. Sur un jeu remis à zéro, la première personne qui se connecterait avec Apple recevrait votre compte.
>
> **Ce qui redémarre.** Le serveur ne lit ses réglages qu'en démarrant. Le bouton **Restart** relance donc le serveur du jeu. Les réponses, les cercles et les comptes restent. Les autres réglages sont relus sans changer, celui de l'alerte compris.
>
> **Quand.** Maintenant, le matin. Jamais entre 17h30 et 18h30. Attendez si vous savez que quelqu'un joue à ce moment-là, votre père dans Chrome par exemple.
>
> 1. Dans l'onglet **Environment** ▲, sur la ligne `COMPTE_PORTEUR`, et sur elle seule, cliquez sur le bouton qui la supprime (une corbeille ▲). Confirmez si Scalingo vous le demande ▲. Ne nous écrivez jamais sa valeur.
> 2. Refaites Ctrl+F avec `COMPTE_PORTEUR` : la barre doit afficher `0/0` ▲. Les autres lignes n'ont pas bougé.
> 3. Cliquez sur **Restart** ▲, et notez l'heure. Si Scalingo redémarre de lui-même, laissez-le faire.
> 4. Attendez deux minutes. Copiez cette adresse, puis collez-la dans un nouvel onglet :
>    `https://elenchos.osc-fr1.scalingo.io/api/etat`
>    Une ligne de texte s'affiche. Vous devez y lire `"fabricationMinimale":25`. Les mots `false` et `origine_refusee` sont normaux.
>    - Vous lisez `0` : rechargez la page chaque minute, pendant cinq minutes. Toujours `0` : écrivez-nous « Version minimale à 0 après le redémarrage. »
>    - La page montre autre chose : écrivez-nous « La page ne montre pas la ligne attendue. »
> 5. Sur votre iPhone, quittez Elenchos, puis rouvrez-le. Le jeu doit s'afficher comme d'habitude. Sinon, arrêtez-vous et écrivez-nous ce que vous voyez, en quelques mots.
>
> Quand c'est fait, écrivez-nous seulement : « COMPTE_PORTEUR retiré. Serveur : normal. iPhone : normal. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans valeur et sans capture.

### Tâche 4 : les quatre images de la page App Store

**Morceau 4, à envoyer dès que la tâche 3 est finie (ou plus tôt : il ne dépend de rien).**

> **Les quatre images de la page App Store** (5 minutes, sur votre PC personnel)
>
> Nous avons refait les quatre images sur la version du jeu en ligne. Vous les mettez sur votre PC, puis vous les regardez. Si vous avez sur votre PC des images d'Elenchos plus anciennes, ne vous en servez pas.
>
> Les quatre adresses, à copier-coller une par une :
> `https://raw.githubusercontent.com/ppcrepin/elenchos/main/docs/etape-6/sortie/captures/1-question-du-jour.png`
> `https://raw.githubusercontent.com/ppcrepin/elenchos/main/docs/etape-6/sortie/captures/2-deviner.png`
> `https://raw.githubusercontent.com/ppcrepin/elenchos/main/docs/etape-6/sortie/captures/3-revelation-18h.png`
> `https://raw.githubusercontent.com/ppcrepin/elenchos/main/docs/etape-6/sortie/captures/4-titres-du-dimanche.png`
>
> 1. Copiez la première adresse, collez-la dans la barre d'adresse de Chrome, puis appuyez sur Entrée. L'image s'affiche.
> 2. Faites Ctrl+S. Une fenêtre « Enregistrer sous » s'ouvre ▲. Cliquez sur **Nouveau dossier** ▲ et nommez-le `Elenchos captures`. Ouvrez ce dossier. Gardez le nom de fichier proposé, puis cliquez sur **Enregistrer** ▲.
> 3. Faites de même avec les trois autres adresses, dans le même dossier.
> 4. Ouvrez le dossier `Elenchos captures`. Vous devez y voir quatre fichiers : `1-question-du-jour`, `2-deviner`, `3-revelation-18h` et `4-titres-du-dimanche`.
> 5. Ouvrez chaque image par un double-clic, et regardez-la.
>    - Image 1 : en haut, « Chaque jour, une vraie proposition politique. » Puis le texte « Parkings gratuits dans les hôpitaux publics », sous la ligne « Une vraie proposition · auteur masqué ».
>    - Image 2 : en haut, « Qui, dans ton cercle, a pensé ça ? » Puis le cercle « Famille » et quatre prénoms : Camille, Hugo, Inès, Paul.
>    - Image 3, sur fond sombre : en haut, « À 18h, le cercle découvre qui avait dit quoi. » Puis « Tu connais ton monde. »
>    - Image 4, sur fond sombre : en haut, « Entre proches, de 3 à 10. » Puis « Le Devin : Camille ». Aucun texte de proposition.
> 6. Trois contrôles, sur les quatre images :
>    - **Contrôle 1** : aucun nom ni visage de député, de candidat ou de parti.
>    - **Contrôle 2** : aucun de ces prénoms n'est celui d'un proche qui joue avec vous, et « Famille » n'est pas le nom de votre cercle.
>    - **Contrôle 3** : aucune réponse n'est la vôtre.
>
> Si un contrôle ne tient pas, arrêtez-vous. Écrivez-nous seulement son numéro, par exemple « Contrôle 2 », sans autre détail. Nous refaisons les images.
>
> Si tout va bien, écrivez-nous seulement : « Les quatre images sont sur mon PC. Rien à signaler. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

---

## 2. Ce qui n'est pas à jour dans la page des fuites

Fichier : `docs/etape-6/sortie/si-les-donnees-fuient.md`.

**À corriger avant l'envoi**
1. **Le mot « Assemblée » (D-180, D-183).** Le corps de la page est à jour : le message aux joueurs dit « tes réponses aux propositions du jeu » (ligne 78). Le renvoi de la ligne 135, lui, est périmé. Il dit encore « Il ne part que si vous dites oui […] sinon, la page repart avec « tes réponses aux textes de l'Assemblée » ». Le porteur a dit oui le 27 décembre (D-183 point 1), et la version qui porte ces mots est en ligne depuis lundi (`ff139639`, D-188 point 11). La capture 1, refaite sur cette version, montre bien « Une vraie proposition · auteur masqué ». Il faut mettre à la place la ligne déjà prévue par la note d'équipe de la ligne 147 : « - Partie 4, le message, « tes réponses aux propositions du jeu » : ce sont les mots du jeu depuis la version du lundi (D-180 point 2, dernière puce ; Juridique d'accord). »
2. **Les notes d'équipe (lignes 139 à 149) ne doivent pas partir.** Elles sont marquées « à ne pas coller » et contiennent des phrases périmées : « D-107 n'est que proposée tant que le porteur n'a pas répondu », « Si le porteur répond « Non, pas de lien » », « à relire par le Vérificateur ». Le fichier envoyé doit s'arrêter au « --- » de la ligne 139.

**À jour**
3. **La coupure en deux touchers (D-146 point 2).** C'est à jour. L'en-bref, le geste 3 et le paragraphe sur la réouverture décrivent bien deux touchers : le lien, puis « Couper le jeu maintenant ». Pour rouvrir, « Rouvrir le jeu » puis « Oui, rouvrir le jeu ». Les mots sont ceux du guide du lien et de la page de coupure (« Un instant… », « Le jeu est coupé depuis », « Ce lien n'a pas marché. »).

**La porte web (D-175) : un manque probable, à juger par Juridique**
4. Ligne 62, contenu de la notification à la CNIL : « combien de joueurs, à peu près (testeurs, ou téléchargements d'App Store Connect) ». Ce décompte oublie les joueurs de Chrome, qui ne sont ni testeurs ni téléchargements. Le père du porteur joue dans Chrome. Proposition : « (testeurs, joueurs de Chrome, ou téléchargements d'App Store Connect) ».
5. Défaut mineur, à juger par Juridique : Google ne figure ni parmi les sources d'alerte (ligne 11 : « Scalingo, GitHub ou Apple »), ni dans « Qui d'autre » (partie 5). Pourtant `GOOGLE_SECRET_CLIENT` est au tableau, et les joueurs de Chrome se connectent par Google. Ce n'est pas bloquant.

**Mineurs, sans urgence**
6. Ligne 17 : « suivez son guide, « L'alerte du nettoyage » ». L'alerte est reportée (D-189). La phrase reste vraie si le message arrive, mais elle renvoie à un guide dont le porteur sait qu'il attend. On peut la laisser.
7. Ligne 29 : depuis lundi, la version minimale est à 25 (D-189 point 9). Une application plus ancienne que la 25 ne joue donc plus. Je ne sais pas ce qu'elle affiche quand le jeu est coupé. La phrase n'est peut-être pas fausse, à vérifier par Back-end.
8. L'en-tête (ligne 3) ne dit pas de mise à jour d'après le 27 décembre. Si le renvoi du point 1 change, ajouter « Mise à jour le 29 décembre (le mot du message aux joueurs, confirmé) ».
9. `COMPTE_PORTEUR` n'a pas de ligne dans la page. C'est normal s'il est absent, ou retiré à la tâche 3. Il resterait à en ajouter une seulement s'il ne pouvait pas être retiré avant l'envoi (Back-end, `rapports/fuite-page-backend.md` : sur une base vidée, il donnerait le compte au premier venu).

---

## 3. Points à trancher par l'orchestrateur

1. **Les phrases nouvelles.** Aucune ne porte de valeur. Elles s'ajoutent à la liste déjà bornée, comme l'a fait D-190 point 3, et sont à inscrire au journal :
   - « Je le trouve. » / « Je ne le trouve pas. » (imposées par le brief ; « Je le trouve. » sert aussi à la fin de 1.2, pour un seul point de reprise) ;
   - « Journaux du routeur : éteints. COMPTE_PORTEUR : absent. Ancienne version remise : non. » et ses variantes « présent » et « oui » ;
   - « COMPTE_PORTEUR retiré. Serveur : normal. iPhone : normal. » ;
   - « Contrôle 1 », « 2 » ou « 3 », qui précise le « écrivez-nous seulement lequel » du pas-à-pas 1.2.

   Les phrases reprises telles quelles : « Les journaux du routeur sont allumés. », « Je ne trouve pas l'option. », « Version minimale à 0 après le redémarrage. », « La page ne montre pas la ligne attendue. »
2. **L'aiguillage selon « Je commence. »**
   - Si la tâche 1 est déjà faite mais pas la 2, envoyez d'abord 1.1 (puis 1.2 s'il le faut) : le morceau 2 suppose l'outil présent.
   - Le morceau 4 ne dépend de rien, et peut partir plus tôt.
   - Après « Les journaux du routeur sont allumés. », il faut une suite que je n'ai pas écrite : l'étiquette d'Apple est à revoir avant l'envoi (D-179 point 2). Je recommande de ne pas lui faire éteindre l'option sans l'avis de Juridique.
3. **Ce que j'ai coupé dans les guides**, sans changer le sens. À faire valider par Cohérence :
   - le contrôle « La page de confidentialité s'affiche » du lien du relecteur : fait lundi (D-188 point 11, vers 14h10) ;
   - « si votre application porte un autre nom que elenchos » et le cas « application introuvable » : le nom a été confirmé lundi par `/api/etat` ;
   - dans le guide de coupure, le cas « Lien prêt. Le jeu est coupé depuis… ». S'il se produit, la consigne du ▲ l'arrête et il nous écrit : c'est plus sûr que de le laisser finir par « Lien de coupure fait. » sans que l'équipe sache que le jeu est coupé ;
   - le paragraphe « pendant une fuite » du même guide : la page jointe le couvre.

   **Ce que j'ai ajouté**, faute de quoi le porteur bute :
   - « Un fichier compressé .zip ne compte pas » ;
   - « Gardez la fenêtre du dossier » ;
   - la question du retour en arrière, en mots simples ;
   - « Si vous avez sur votre PC des images d'Elenchos plus anciennes, ne vous en servez pas » : celles du 26 décembre portaient l'ancienne étiquette.
4. **La forme du fichier joint.** Je recommande d'envoyer les parties 1 à 6, les Limites, « Décisions antérieures touchées » et les Renvois, renvois corrigés, et rien après la ligne 139. « Décisions antérieures touchées » est long et plein de codes. C'est permis en fin de page (D-082), et la page dit déjà que seule la partie 2 est à lire de près. Le couper serait plus léger, mais le porteur ne recevrait plus le même document que celui qui a été relu.
5. **Le retrait de `COMPTE_PORTEUR`** est un geste du porteur sur un réglage, pas une mise en ligne. Je n'y ai donc pas mis d'« allez-y ». Il répond à D-137 point 3 (« à demander au porteur, par oui ou par non ») et applique D-068 (« retiré du serveur après usage »). À confirmer par Cohérence.
6. **À vérifier avant d'envoyer le morceau 4** : que les quatre adresses s'ouvrent bien. Je n'ai rien pu lancer. Les fichiers existent dans le dépôt local, à ces chemins exacts. Leur présence sur `main` chez GitHub est une déduction tirée de la règle des envois, pas un constat.

**Décisions antérieures touchées** : D-140 point 1, étendu par les phrases du point 1, comme D-190 point 3. Aucune autre.

---

## 4. Limites

- **Lecture incomplète.** Je n'ai pas lu `docs/decisions.md` en entier : il compte plus de 4 600 lignes. J'ai lu D-068, D-082, D-137, D-146, D-163, D-175, D-179 à D-183 et D-188 à D-190. Je n'ai pas lu `docs/projet.md`. Une décision que je n'ai pas lue pourrait toucher un geste.
- **Écrans non vus** : ceux de Scalingo (Public Routing, le nom exact de l'option « Router logs », la corbeille de l'onglet Environment, un redémarrage automatique éventuel après une suppression), et les mots de Windows et de Chrome (« Extraire tout… », « Ouvrir l'emplacement du fichier », « Enregistrer sous », « Nouveau dossier », `0/0`). Tous sont de mémoire et portent ▲.
- **Ctrl+F sur l'onglet Environment** : si Scalingo affiche la liste en plusieurs pages, ou la cache à la recherche, `0/0` pourrait mentir. Ce n'est pas vérifié. Le porteur peut encore lire la liste à l'œil.
- **`COMPTE_PORTEUR`** : ce qu'il fait vient de D-068 et de la revue de code (`rapports/sortie-revue-code.md`, I3), pas d'une lecture du code. Le premier pas-à-pas disait de ne pas le poser : il est probablement absent.
- **Le redémarrage** : je ne sais pas si un joueur voit une coupure pendant le Restart. Le morceau ne promet rien. Il reprend seulement le conseil d'attendre si quelqu'un joue.
- **La relecture de la page en 5 minutes** est optimiste pour une page aussi longue. Le morceau renvoie donc d'abord à la partie 2.
- **À tester avec le porteur lui-même** :
  - distingue-t-il `COMPTE_PORTEUR` d'`ALERTE_PORTEUR` devant la liste ?
  - trouve-t-il seul l'option des journaux du routeur ?
  - « Ancienne version remise » a-t-il un sens pour lui ?
  - remplace-t-il le bon mot dans la phrase à copier, sans rien ajouter ?
  - Ctrl+S sur une image lui donne-t-il bien un fichier `.png` ?
