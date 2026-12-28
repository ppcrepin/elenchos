# Les morceaux du mardi 29 : tâches 1 à 4

*Pour l'équipe : chaque morceau part seul, au moment dit, sans les guillemets de citation. Écrits par UX (`rapports/morceaux-mardi-29-ux.md`), d'après les guides relus ; plan : `annonce-mardi-29.md` (D-190). Relus par Cohérence (`rapports/morceaux-mardi-29-coherence.md`) et le Vérificateur (`rapports/morceaux-mardi-29-verificateur.md`), corrections appliquées.*

**Aiguillage après « Je commence. »** (pour l'équipe, à ne pas coller)
- Aucune tâche faite : 1.1.
- Tâche 1 faite, pas la 2 : 1.1, puis 1.2 s'il le faut. Après « Je le trouve. », envoyer le morceau 2, jamais 1.3.
- Tâche 2 faite, pas la 1 : 1.1, 1.2 s'il le faut, 1.3. Après « Lien fait. », envoyer le morceau 2 bis.
- Tâches 1 et 2 faites : le morceau 2 bis.
- Le morceau 4 peut partir à tout moment ; avant, ouvrir ses quatre adresses (constatées le 28 décembre : HTTP 200).
- Après « Les journaux du routeur sont allumés. », « Je ne trouve pas l'option. » ou « Ancienne version remise : oui. » : aucun morceau n'est écrit. Le morceau 4 peut partir, mais « Tout est prêt pour l'envoi » attend (D-179 point 2, D-190 point 6 ter).
- Si la réponse à « Je commence. » dit qu'un lien du relecteur a déjà été fabriqué avant, la commande de 1.3 est la reprise que l'accord couvre : il n'en reste plus.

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
> - La commande finit sans lien, ou le lien ne commence pas par `https://elenchos.osc-fr1.scalingo.io/`. Ne vous en servez pas. Dites-le-nous en quelques mots, sans recopier le lien.
> - Votre mot de passe ou votre code est refusé : refaites le geste 3.
> - Vous lisez « L’outil n’a pas pu faire ce geste. », ou une phrase qui commence par « Il manque la base ». Arrêtez-vous, et recopiez-nous ces mots.
> - Le lien s'est perdu. Scalingo en garde une copie dans l'onglet **Activity** ▲ de votre application. Sinon, refaites les gestes 1 à 7 : cela fabrique un nouveau lien, au même prix. Votre accord couvre une reprise, une seule. Si vous avez déjà relancé le geste 4, écrivez-nous d'abord.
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
> 1. Ouvrez la fenêtre du dossier où se trouve `scalingo.exe`. Si vous l'avez fermée : Explorateur de fichiers, **Téléchargements**, le dossier qui commence par `scalingo`, puis ses dossiers (ou cherchez `scalingo.exe`, comme tout à l'heure). Cliquez dans la barre d'adresse, écrivez `powershell` à la place du chemin, puis appuyez sur Entrée.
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
> - La dernière ligne de PowerShell, ou la page de l'iPhone, dit « Le jeu est coupé depuis », suivi de l'heure. Arrêtez-vous, ne touchez à rien, et recopiez-nous ces mots, sans le lien.
> - La page de l'iPhone dit « Ce lien n'a pas marché. ». Elle ajoute « coupez par Scalingo, avec l'équipe » : ce n'est pas pour aujourd'hui, cette phrase vaut pour une fuite. Vérifiez votre connexion, puis touchez de nouveau le lien de l'e-mail. Si elle le redit, refaites les gestes 4 et 5 avec le lien encore affiché dans PowerShell, puis le geste 6 avec le nouvel e-mail. Effacez ensuite le premier e-mail. Si la page le dit toujours, écrivez-nous ces mots, sans le lien.
> - Vous avez touché « Couper le jeu maintenant » par erreur. La page dit « Le jeu est coupé depuis », suivi de l'heure, puis « Rouvrez seulement avec l'équipe ». Sans fuite, vous pouvez rouvrir seul. Touchez « Rouvrir le jeu », puis « Oui, rouvrir le jeu ». La page redit « Le jeu est ouvert. » Écrivez-le-nous ensuite.
> - PowerShell affiche une phrase qui commence par « L’outil n’a pas pu faire ce geste. », ou par « Il manque la base ». Arrêtez-vous, et recopiez-nous ces mots.
> - Le lien a pu partir ailleurs, ou vous l'avez perdu. Refaites les gestes 1 à 7, pas entre 17h30 et 18h30 ; après l'envoi à Apple, écrivez-nous d'abord. Un nouveau lien est fabriqué, et l'ancien ne marche plus. Effacez ensuite l'ancien e-mail. Votre accord couvre une reprise, une seule. Au-delà, écrivez-nous d'abord.
> - Autre chose : recopiez-nous les mots de la fenêtre ou de la page, sans mot de passe, ni code, ni lien.
>
> Quand c'est fait, écrivez-nous seulement : « Lien de coupure fait. Page des fuites relue. » Jamais le lien lui-même.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien.

**Morceau 2 bis, seulement si le lien de coupure est déjà fait.** La page « Si les données fuient » est jointe au message.

> **La page « Si les données fuient »** (5 minutes)
>
> La page est jointe à ce message. Lisez-la une fois, au calme. Lisez surtout la partie 2, la page d'urgence : le reste sert de référence. Gardez-la à portée de main.
>
> Quand c'est fait, écrivez-nous seulement : « Page des fuites relue. »

### Tâche 3 : un coup d'œil chez Scalingo

**Morceau 3.1, après « Lien de coupure fait. Page des fuites relue. » ou « Page des fuites relue. »**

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
> 5. Faites Ctrl+F. Collez `COMPTE_PORTEUR`, puis appuyez sur Entrée. S'il n'est pas dans la liste, la barre de recherche de Chrome affiche `0/0` ▲. Regardez aussi la liste des yeux : aucun nom ne doit commencer par COMPTE.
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
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous seulement le mot que vous ne trouvez pas, par exemple « Environment ». Jamais une valeur, jamais une capture.

**Morceau 3.2, seulement après « COMPTE_PORTEUR : présent »**

> **Retirer `COMPTE_PORTEUR`** (10 minutes, sur votre PC personnel, puis sur votre iPhone)
>
> **Ce que fait ce réglage.** Il servait au tout début, quand le jeu n'avait encore aucun compte : il ouvrait le vôtre à votre première connexion avec Apple. Aujourd'hui, il n'a plus d'effet. Il doit pourtant partir avant l'envoi. Sur un jeu remis à zéro, la première personne qui se connecterait avec Apple recevrait un compte à votre pseudo, sans avoir donné son accord.
>
> **Ce qui redémarre.** Le serveur ne lit ses réglages qu'en démarrant. Le bouton **Restart** relance donc le serveur du jeu. Les réponses, les cercles et les comptes restent. Les autres réglages sont relus sans changer, celui de l'alerte compris.
>
> **Quand.** Maintenant. Jamais entre 17h et 18h30 : s'il est plus de 17h, attendez 18h30. Attendez si vous savez que quelqu'un joue à ce moment-là, votre père dans Chrome par exemple.
>
> 1. Dans l'onglet **Environment** ▲, sur la ligne `COMPTE_PORTEUR`, et sur elle seule, cliquez sur le bouton qui la supprime (une corbeille ▲). Confirmez si Scalingo vous le demande ▲. Ne nous écrivez jamais sa valeur.
> 2. Refaites Ctrl+F avec `COMPTE_PORTEUR` : la barre doit afficher `0/0` ▲. Les autres lignes n'ont pas bougé. Aucun nom ne commence plus par COMPTE.
> 3. Cliquez sur **Restart** ▲, et notez l'heure. Si Scalingo redémarre de lui-même, laissez-le faire.
> 4. Attendez deux minutes. Copiez cette adresse, puis collez-la dans un nouvel onglet :
>    `https://elenchos.osc-fr1.scalingo.io/api/etat`
>    Une ligne de texte s'affiche. Vous devez y lire `"fabricationMinimale":25`. Les mots `false` et `origine_refusee` sont normaux.
>    - Vous lisez `0` : rechargez la page chaque minute, pendant cinq minutes. Toujours `0` : écrivez-nous « Version minimale à 0 après le redémarrage. »
>    - La page montre autre chose : écrivez-nous « La page ne montre pas la ligne attendue. »
> 5. Sur votre iPhone, quittez Elenchos, puis rouvrez-le. Le jeu doit s'afficher comme d'habitude. Sinon, arrêtez-vous et écrivez-nous seulement : « iPhone : pas normal. » Nous vous guiderons.
>
> Quand c'est fait, écrivez-nous seulement : « COMPTE_PORTEUR retiré. Serveur : normal. iPhone : normal. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous seulement le mot que vous ne trouvez pas, par exemple « Environment ». Jamais une valeur, jamais une capture.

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
