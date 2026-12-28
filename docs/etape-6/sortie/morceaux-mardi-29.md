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

## Tâches 5 à 9

*Pour l'équipe : écrits par UX (`rapports/morceaux-mardi-29-taches-5-a-9-ux.md`, partie 1, où sont aussi ses seize points à trancher), relus par le Vérificateur (`rapports/morceaux-mardi-29-taches-5-a-9-verificateur.md`, OK avec corrections, toutes appliquées ici) et par Cohérence. Les notes pour Apple (morceau 8.4) : les deux variantes sont comparées, par script, au texte de référence (`sortie/juridique.md` 5.1) ; après chaque retrait, repasser le bloc final au script, comparaison et taille.*

**Aiguillage des tâches 5 à 9** (pour l'équipe, à ne pas coller)
- Au « Je commence. », constater que le porteur a vu la révélation de lundi avec la version 28 (D-188 point 11) ; sinon, le titre de 8.2 change.
- Aucun morceau ne part de 17h30 à 18h30.
- Le morceau 6.1 part à 16h au plus tard. Si la tâche 5 n'est pas finie à 16h, 6.1 part quand même : seule la tâche 6 a une heure ferme. La tâche 5 reprend après 18h30, et « Tout est prêt » attend sa phrase de fin (seul cas où l'ordre de D-190 point 1 se déplace).
- Après « Le lien ouvre Safari. » : la conduite de Back-end (`rapports/si-le-lien-ouvre-safari-backend.md`, en cours) ; « Tout est prêt » attend.
- « Tout est prêt pour l'envoi » et 8.1 ne partent qu'après « Les vidéos sont sur mon PC. », une fois lues les captures de la tâche 5, et sans signal en attente (« Le lien ouvre Safari. », « Portrait de Camille : pas vu. », un défaut sur l'iPad, « Ce n'est pas le Cercle de démonstration. », « Je ne retrouve pas mon cercle. »). Ce message garde une ligne sur les notes (D-143 point 3, pas-à-pas 1.9, D-190 point 6 ter) : le texte vient prêt à coller, et dit si la phrase de l'iPad en est retirée.
- Le morceau 9 ne part qu'après lecture des captures de 8.1 et de 8.2.
- Après « À 17h, ce n'est pas fini » : le porteur est hors de son compte. Lui envoyer à 18h30 les gestes 1 à 3 de 7.4 ; le jour de l'envoi redevient son choix (D-163, D-102 point 3).

### Tâche 5 : les quatre premières pages d'App Store Connect

**Morceau 5.1, après « Les quatre images sont sur mon PC. Rien à signaler. »** Il part aussi si le porteur a dit, en commençant, que la tâche 5 était faite : il sert alors de vérification.

> **Ces pages sont-elles déjà remplies ?** (8 minutes, sur votre PC personnel)
>
> Vous avez peut-être rempli certaines pages avant aujourd'hui. Ce coup d'œil le dit, page par page. Ensuite, vous ne remplissez que celles qui manquent. Dans ce morceau, vous ne changez rien.
>
> 1. Copiez cette adresse, collez-la dans Chrome, puis appuyez sur Entrée :
>    `https://appstoreconnect.apple.com`
>    Connectez-vous : Apple envoie un code sur votre iPhone ▲. Puis **Apps** › **Elenchos**, onglet **Distribution** (autrefois App Store) ▲.
> 2. Dans la colonne de gauche, ouvrez **Informations sur l'app** (App Information) ▲. Trois marques : le sous-titre « Devine l’avis de tes proches » ; la catégorie **Jeux** (Games) ; la classification par âge **16+** ▲.
> 3. Ouvrez le menu **Business** ▲, en haut, rubrique **Digital Services Act** ▲. Une marque : **Ceci n'est pas un compte de commerçant** (This is not a trader account) ▲. Puis revenez à **Apps** › **Elenchos**.
> 4. Ouvrez **Tarifs et disponibilité** (Pricing and Availability) ▲. Trois marques : le prix **Gratuit** (Free) ; la France seule parmi les pays ▲ ; le Mac et l'Apple Vision Pro décochés ▲.
> 5. Ouvrez **Confidentialité de l'app** (App Privacy) ▲. Deux marques : sous « Données liées à vous » (Data Linked to You) ▲, quatre titres, Informations sensibles, Contenu utilisateur, Identifiants et Données d'utilisation ; et plus aucun bouton **Publier** (Publish) qui attend ▲.
> 6. Si une page a toutes ses marques, elle est faite. S'il en manque une, ou si vous doutez, elle est à faire : la refaire ne coûte rien.
> 7. Pour chaque page faite, envoyez-nous une capture, comme d'habitude : **Informations sur l'app**, **Tarifs et disponibilité**, **Confidentialité de l'app**. Jamais de capture de la rubrique **Business**.
>
> Jamais vos mots de passe ni vos codes.
>
> Si les quatre pages sont faites, écrivez-nous seulement : « Les quatre premières pages sont remplies. »
>
> Sinon, copiez cette phrase, et changez « faite » en « à faire » là où une marque manque :
> « Informations : faite. Commerçant : faite. Tarifs : faite. Confidentialité : faite. »
>
> ▲ : un mot d'écran non vérifié. App Store Connect peut être en anglais : le mot anglais est entre parenthèses. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

**Morceau 5.2, seulement après « Informations : à faire »**

> **Informations sur l'app** (8 minutes, sur votre PC personnel)
>
> 1. Dans la colonne de gauche, ouvrez **Informations sur l'app** (App Information) ▲.
> 2. **Nom** (Name) : il dit déjà `Elenchos`. N'y touchez pas. S'il dit autre chose, laissez-le tel quel. Ajoutez alors à votre phrase de fin : « Le nom n'est pas Elenchos. »
> 3. **Sous-titre** (Subtitle) ▲ : copiez-collez ce texte, apostrophe comprise :
>    `Devine l’avis de tes proches`
> 4. **Langue principale** (Primary Language) ▲ : elle dit déjà Français (France). N'y touchez pas.
> 5. **Catégorie** (Category) ▲ : en principale, **Jeux** (Games). En sous-catégories, **Questions-réponses** (Trivia) ▲ et **Jeux de société** (Board) ▲. Rien d'autre.
> 6. **Droits relatifs au contenu** (Content Rights) ▲ : à la question sur le contenu tiers (third-party content) ▲, répondez **Oui** (Yes), puis **J'ai les droits nécessaires** (I have the necessary rights) ▲.
> 7. Ne touchez à aucun de ces quatre champs : **Contrat de licence** (License Agreement) ▲, **Bundle ID**, **SKU**, **Identifiant Apple** (Apple ID) ▲.
> 8. Cliquez sur **Enregistrer** (Save) ▲, en haut à droite.
>
> Écrivez-nous seulement : « Informations enregistrées. »
>
> ▲ : (même ligne qu'en 5.1)

**Morceau 5.3, après « Informations enregistrées. »**

> **L'âge du jeu** (7 minutes, sur votre PC personnel)
>
> Apple demande par un questionnaire à qui le jeu s'adresse. Le résultat doit être 16+ : le jeu se joue dès 15 ans, et 16+ est le premier âge d'Apple qui ne descend pas sous 15 ans. Quatre réponses ne sont pas « Non » : les joueurs écrivent des pseudos que d'autres voient, et de vraies propositions peuvent parler d'alcool, de tabac ou de santé.
>
> 1. Sur la même page, trouvez **Classification par âge** (Age Rating) ▲, puis cliquez sur **Modifier** (Edit) ou **Configurer** (Set Up) ▲.
> 2. Répondez partout **Non** (No) ou **Aucun** (None), sauf à ces quatre questions ▲ :
>    - « Contenu généré par les utilisateurs » (User-Generated Content) : **Oui** (Yes) ;
>    - « Alcool, tabac ou drogues, usage ou références » (Alcohol, Tobacco, or Drug Use or References) : **Peu fréquent** (Infrequent) ;
>    - « Informations médicales ou sur des traitements » (Medical or Treatment Information) : **Peu fréquent** ;
>    - « Sujets de santé ou de bien-être » (Health or Wellness Topics) : **Peu fréquent**.
> 3. À la fin, Apple calcule sans doute **13+** ▲. S'il affiche un autre âge jusqu'à 16+, continuez. S'il affiche 18+, arrêtez-vous et écrivez-le-nous.
> 4. Dans **Catégories d'âge et dérogation** (Age Categories and Override) ▲, choisissez **Remplacer par une classification plus élevée** (Override to Higher Age Rating) ▲, puis **16+**.
> 5. **Conçue pour les enfants** (Made for Kids) ▲ : non.
> 6. Validez, puis cliquez sur **Enregistrer** (Save) ▲.
> 7. Envoyez-nous une capture de la page, comme d'habitude. On doit y voir « 16+ » et la catégorie.
>
> Si Apple ne propose pas 16+, arrêtez-vous, et écrivez-nous l'âge qu'il affiche.
>
> Écrivez-nous seulement : « Âge : 16+. »
>
> ▲ : (même ligne qu'en 5.1)

**Morceau 5.4, seulement après « Commerçant : à faire » ou « Tarifs : à faire »**, après 5.3 si celui-ci part aussi

> **Commerçant, puis tarifs** (8 minutes, sur votre PC personnel)
>
> Apple demande si vous êtes commerçant au sens de la loi européenne. Vous nous avez dit que non : Elenchos ne vous rapporte rien. Il reste à le dire à Apple. Sans cette réponse, le jeu ne sort pas en France.
>
> 1. Ouvrez le menu **Business** ▲, en haut, rubrique **Digital Services Act** ▲ (peut-être « Loi sur les services numériques »).
> 2. Si l'écran affiche déjà **Ceci n'est pas un compte de commerçant** (This is not a trader account) ▲, n'y touchez pas, et passez au geste 4. Sinon, choisissez-le, puis validez. Ni votre adresse ni votre téléphone ne sont publiés.
> 3. Si l'écran vous déclare commerçant (trader) ▲, ou s'il vous demande une adresse ou un téléphone, arrêtez-vous. Écrivez-nous ce qu'il dit, sans votre adresse ni votre téléphone.
> 4. Revenez à **Apps** › **Elenchos**, puis ouvrez **Tarifs et disponibilité** (Pricing and Availability) ▲. **Prix** (Price) ▲ : **0,00 €, Gratuit** (Free) ▲.
> 5. **Disponibilité de l'app** (App Availability) ▲ : la France seulement. Tous les autres pays doivent être décochés ▲. S'il y a un bouton pour tout décocher d'un coup ▲, servez-vous-en, puis cochez la France.
> 6. **Précommande** (Pre-Order) ▲ : non.
> 7. Décochez **Apps pour iPhone et iPad sur les Mac avec puce Apple** (iPhone and iPad Apps on Apple Silicon Macs) ▲, puis **Apple Vision Pro** ▲. L'iPad reste coché : n'y touchez pas.
> 8. Cliquez sur **Enregistrer** (Save) ▲. Puis envoyez-nous une capture de cette page, comme d'habitude.
>
> Jamais de capture de la rubrique **Business** : elle peut porter vos coordonnées.
>
> Écrivez-nous seulement : « Commerçant et tarifs faits. »
>
> ▲ : (même ligne qu'en 5.1)

**Morceau 5.5, seulement après « Confidentialité : à faire »**, toujours en dernier. *Note d'équipe : si 5.5 ne part pas, le dernier morceau envoyé finit par « Les quatre premières pages sont remplies. » au lieu de sa propre phrase.*

> **Confidentialité de l'app** (15 minutes, sur votre PC personnel)
>
> Cette page dit aux joueurs ce que le jeu garde. Vous cochez cinq types de données. L'adresse e-mail n'en fait pas partie : cette version ne propose pas la connexion par e-mail.
>
> 1. Allez dans **Apps** › **Elenchos**, puis, dans la colonne de gauche, **Confidentialité de l'app** (App Privacy) ▲.
> 2. **URL de la politique de confidentialité** (Privacy Policy URL) ▲ : copiez-collez
>    `https://elenchos.osc-fr1.scalingo.io/confidentialite`
>    **URL des choix de confidentialité** (Privacy Choices URL) ▲ : laissez vide.
> 3. Cliquez sur **Commencer** (Get Started) ou **Modifier** (Edit) ▲. À la question « Collectez-vous des données à partir de cette app ? » (Do you or your third-party partners collect data from this app?) ▲, répondez **Oui** (Yes).
> 4. Cochez exactement ces cinq types, rien d'autre ▲ :
>    - **Informations sensibles** (Sensitive Info) ;
>    - **Contenu utilisateur** › **Contenu de jeu** (User Content › Gameplay Content) ;
>    - **Identifiants** › **Identifiant utilisateur** (Identifiers › User ID) ;
>    - **Identifiants** › **Identifiant de l'appareil** (Identifiers › Device ID) ;
>    - **Données d'utilisation** › **Interaction avec le produit** (Usage Data › Product Interaction).
>    Ne cochez ni l'adresse e-mail, ni les diagnostics, ni la localisation, ni les contacts.
> 5. Pour chacun des cinq, cliquez sur **Configurer** (Set Up) ▲, puis donnez trois réponses ▲ :
>    - la finalité : **Fonctionnalité de l'app** (App Functionality), seule. Pour **Interaction avec le produit**, cochez aussi **Analyses** (Analytics) ;
>    - « Liées à l'identité de l'utilisateur ? » (Linked to the user) : **Oui** ;
>    - « Utilisées pour le suivi ? » (Used for tracking) : **Non**.
> 6. Cliquez sur **Publier** (Publish) ▲, en haut à droite. Sans ce geste, tout reste un brouillon.
> 7. Lisez le résumé. Sous « Données liées à vous » (Data Linked to You) ▲, il doit dire : Informations sensibles, Contenu utilisateur, Identifiants, Données d'utilisation. Aucune donnée n'est « utilisée pour vous suivre » (Data Used to Track You) ▲. Envoyez-nous une capture de ce résumé, comme d'habitude.
>
> Si Apple pose une question sur l'adresse internet des joueurs, n'y répondez pas. Écrivez-nous d'abord ses mots.
>
> Écrivez-nous seulement : « Les quatre premières pages sont remplies. »
>
> ▲ : (même ligne qu'en 5.1)

### Tâche 6 : la première vidéo, avant 17h

**Morceau 6.1, après « Les quatre premières pages sont remplies. »**, envoyé au plus tard à 16h

> **Répondre, préparer l'iPhone, vous déconnecter** (10 minutes, sur votre iPhone)
>
> Cet après-midi, vous filmez en deux courtes vidéos le chemin que suivra la personne d'Apple. Vous filmez avec un compte de passage, créé avec Google : « le compte de la vidéo ». Vous l'effacerez ce soir. Votre compte, votre cercle et vos réponses restent.
>
> Dans votre compte, ne touchez jamais « Quitter » ni « Tout effacer ». Ce soir, vous les toucherez une fois, avec le compte de la vidéo : nous vous dirons quand.
>
> 1. Dans Elenchos, dans votre compte, répondez au texte du jour, si ce n'est pas déjà fait. Vous ne revenez dans votre compte que ce soir.
> 2. Ouvrez le Centre de contrôle : glissez le doigt depuis le coin en haut à droite. Puis **Concentration** ▲ › **Ne pas déranger**. Sinon, vos notifications seraient filmées.
> 3. Dans le même Centre de contrôle, cherchez le bouton **Enregistrement de l'écran**, un rond dans un cercle ▲. S'il n'y est pas, ajoutez-le dans **Réglages** › **Centre de contrôle** ▲.
> 4. Ouvrez l'e-mail « Elenchos : lien du relecteur ». Touchez le lien **longuement**, puis **Copier** ou **Copier le lien** ▲. Jamais d'un coup bref : votre compte est encore ouvert.
> 5. Ouvrez **Notes**, créez une note, et collez-y le lien.
> 6. Ayez sous la main l'adresse et le mot de passe de votre compte Gmail, celui de la connexion avec Google.
> 7. Dans Elenchos, allez dans **Moi** › **⚙ Réglages**, en haut à droite. Touchez **Me déconnecter**, à droite de « Connexion : Apple ». « Quitter » est juste en dessous : n'y touchez pas. Le nouvel écran doit dire « Te déconnecter ? » : alors seulement, touchez **Me déconnecter**. S'il dit autre chose, touchez **Annuler** ou **Fermer**, puis recommencez.
> 8. Elenchos revient à l'accueil. Rien n'est effacé. Ne touchez ni « Créer mon cercle », ni « J'ai déjà un compte ».
>
> Écrivez-nous seulement : « Répondu. iPhone prêt. Déconnecté. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien.

**Morceau 6.2, après « Répondu. iPhone prêt. Déconnecté. »**

> **Filmer l'arrivée de la personne d'Apple** (10 minutes, sur votre iPhone)
>
> Vous jouez comme un nouveau venu qui arrive par le lien. Répondez comme vous voulez : Apple verra ces réponses, qui sont celles du compte de la vidéo, effacé ce soir.
>
> 1. Dans le Centre de contrôle, touchez **Enregistrement de l'écran** ▲. Trois secondes passent, puis l'enregistrement commence.
> 2. Dans Notes, touchez le lien **longuement**. Si le menu propose **Ouvrir dans Elenchos** (Open in Elenchos) ▲, choisissez-le. Sinon, fermez le menu en touchant à côté ▲, puis touchez le lien d'un coup bref. Retenez lequel a marché : le menu, ou le toucher bref.
> 3. Elenchos s'ouvre sur l'invitation de Camille ▲. Le premier texte s'affiche : lisez-le, puis touchez **Donner mon avis**.
> 4. À « Ton avis ? », touchez une position. La carte d'accord s'ouvre : lisez-la, puis acceptez. Vous revenez à « Ton avis ? », avec votre position déjà choisie. Viennent ensuite la raison, votre pari sur la réponse de Camille, puis la révélation.
> 5. Refaites la même chose pour les deux textes suivants. La carte ne revient pas.
> 6. L'écran du compte s'ouvre. Tapez un pseudo qui n'est pas le vôtre, par exemple Dominique. Évitez Camille, Sacha, Alex et Morgan : ces pseudos sont déjà dans ce cercle. Laissez l'écran affiché deux secondes.
> 7. Arrêtez l'enregistrement : touchez le témoin rouge en haut de l'écran, puis **Arrêter** ▲. La page de Google montrerait votre adresse : elle ne doit pas être filmée.
> 8. Restez sur cet écran, sans rien toucher.
>
> **Si ça bloque**
> - L'écran dit que le lien ne marche pas : vous êtes sans doute encore connecté. Arrêtez l'enregistrement. Refaites les gestes 7 et 8 du morceau précédent, puis reprenez ici au geste 1.
> - Le lien ouvre Safari : arrêtez l'enregistrement, et écrivez-nous seulement « Le lien ouvre Safari. »
> - À 17h, ce n'est pas fini : arrêtez-vous là, sans rien effacer, et écrivez-le-nous.
>
> Écrivez-nous seulement : « Enregistrement arrêté, avant Google. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien.

**Morceau 6.3, après « Enregistrement arrêté, avant Google. »**

> **Le compte de la vidéo, puis la suite filmée** (10 minutes, sur votre iPhone)
>
> 1. Touchez **Continuer avec Google**. Jamais « Continuer avec Apple » : il vous ramènerait dans votre vrai compte.
> 2. Tapez votre adresse Gmail et votre mot de passe. Si Google demande une confirmation ou un code, donnez-le. Puis touchez **Continuer** ▲.
> 3. En haut de l'écran, Elenchos doit afficher « Tu as rejoint Cercle de démonstration. ». S'il affiche autre chose, votre cercle par exemple, arrêtez-vous. Ne touchez pas « Tout effacer », et écrivez-nous seulement : « Ce n'est pas le Cercle de démonstration. »
> 4. Relancez l'enregistrement.
> 5. Dans l'onglet **Aujourd'hui** ▲, jouez Deviner : ce sont les réponses d'hier de Camille, Sacha, Alex et Morgan. Puis Répondre : le texte du jour, l'avis, puis la raison.
> 6. Dans **Le Cercle**, touchez le visage de Camille. Son portrait s'ouvre à côté du vôtre. Revenez en arrière. Si le portrait ne s'ouvre pas, ou s'il est vide, continuez, et dites-le dans votre phrase de fin.
> 7. Arrêtez l'enregistrement. Deux vidéos sont maintenant dans **Photos**. Vous pouvez couper « Ne pas déranger » jusqu'au soir.
>
> **Si ça bloque**
> - Vous avez touché « Continuer avec Apple » : vous êtes dans votre vrai compte, et rien n'y est perdu. Ne touchez pas « Tout effacer ». Écrivez-le-nous : nous vous dirons où reprendre.
> - À 17h, ce n'est pas fini : arrêtez l'enregistrement, ne touchez plus à rien, et écrivez-le-nous.
>
> Jamais les vidéos, ni une capture d'Elenchos : elles montrent des réponses.
>
> Écrivez-nous seulement, en gardant le geste qui a ouvert le lien :
> « Parcours filmé, compte de la vidéo créé avec Google. Le lien s'est ouvert par le menu. »
> ou « Parcours filmé, compte de la vidéo créé avec Google. Le lien s'est ouvert par un toucher bref. »
> Si le portrait de Camille ne s'est pas ouvert, ou s'il était vide, ajoutez : « Portrait de Camille : pas vu. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien, sans votre adresse Gmail, et sans aucune réponse du jeu.

### Tâche 7 : la seconde vidéo, à partir de 18h30

**Morceau 7.1, à 18h30, après la phrase de fin de 6.3**

> **La révélation, filmée** (5 minutes, sur votre iPhone)
>
> La révélation est là dès 18h. Par prudence, commencez à 18h30 seulement.
>
> 1. Remettez **Ne pas déranger**, si vous l'aviez coupé.
> 2. Lancez l'enregistrement de l'écran.
> 3. Ouvrez Elenchos : la révélation du cercle de démonstration vous attend ▲. Suivez-la jusqu'au bout. Si le message de 18h est arrivé, il vient du compte de la vidéo : c'est normal.
> 4. Arrêtez l'enregistrement. Une troisième vidéo est dans Photos.
> 5. Allez dans **Moi** › **⚙ Réglages**, en haut à droite. Lisez ces trois lignes, sans rien toucher :
>    - « Pseudo » montre le pseudo de la vidéo ;
>    - « Connexion » dit Google ;
>    - la ligne des cercles dit Cercle de démonstration, et rien d'autre.
> 6. Restez sur cet écran.
>
> Si les trois lignes sont bonnes, écrivez-nous seulement :
> « Révélation filmée. Réglages : pseudo de la vidéo, Google, Cercle de démonstration. »
>
> Si vous y voyez votre pseudo, Apple ou le nom de votre cercle, vous êtes dans votre vrai compte. Ne touchez à rien, et écrivez-nous seulement : « Réglages : c'est mon vrai compte. »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien, sans votre adresse Gmail, et sans aucune réponse du jeu.

**Morceau 7.2, seulement après la phrase exacte « Révélation filmée. Réglages : pseudo de la vidéo, Google, Cercle de démonstration. »** Si la réponse est autre, 7.2 ne part pas.

> **Quitter, puis Tout effacer, avec le compte de la vidéo** (7 minutes, sur votre iPhone)
>
> Apple veut qu'on trouve sans peine où effacer son compte. Vous essayez ce chemin avant la personne d'Apple, et vous le filmez.
>
> **Jamais avec votre compte.** « Quitter » vous sortirait de votre cercle, et « Tout effacer » effacerait tout. Au moindre doute, touchez **Annuler**.
>
> 1. Vous êtes dans Réglages. Relisez la ligne « Connexion » : elle dit Google. Touchez **← Moi**, en haut à gauche. Puis lancez l'enregistrement.
> 2. Touchez **⚙ Réglages**. Sur la ligne des cercles, touchez **Quitter**, le dernier des trois mots à droite.
> 3. L'écran « Quitter Cercle de démonstration ? » s'ouvre. Laissez-le deux secondes, puis touchez **Quitter**. S'il porte un autre nom, touchez **Annuler**, arrêtez l'enregistrement, et écrivez-nous.
> 4. L'écran « Nomme ton cercle » s'ouvre. Il dit « Tu n'es plus dans aucun cercle. ». Ne touchez ni la case du nom, ni « Créer le cercle ». Touchez **Réglages**, juste au-dessus de « Créer le cercle ».
> 5. Les Réglages s'ouvrent, avec **← Retour** en haut à gauche. « Connexion » dit Google, et la ligne des cercles a disparu. Touchez **Tout effacer**, en bas.
> 6. L'écran « Tout effacer ? » s'ouvre. Il ne doit dire que deux choses : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. », puis une phrase sur les copies de secours. Laissez-le deux secondes, puis touchez **Tout effacer**. S'il parle d'Apple ou de « tes cercles », touchez **Annuler**, arrêtez l'enregistrement, et écrivez-nous.
> 7. L'écran dit « C'est effacé. ». Aucune fenêtre d'Apple ne s'est ouverte : c'est normal. Laissez l'écran deux secondes, puis arrêtez l'enregistrement : c'est la quatrième vidéo. Ne supprimez pas l'application. Touchez **Fermer**.
> 8. La preuve, sans filmer. Elenchos est revenu à l'accueil. Touchez **J'ai déjà un compte**, puis **Continuer avec Google**, avec votre Gmail. L'écran doit dire « Aucun compte Elenchos n'est lié à ce compte Google. ». Ne touchez ni « Créer mon cercle », ni « Se connecter avec Apple ».
>
> **Si ça bloque**
> - Après « Quitter », l'écran dit « Tu n'es plus dans aucun cercle. » avec un bouton **Continuer** : touchez-le, puis reprenez au geste 4.
> - « Nomme ton cercle » n'a pas de ligne « Réglages » : arrêtez l'enregistrement, ne créez pas de cercle, et écrivez-nous.
> - L'écran dit « On ne sait pas si c'est effacé. » : touchez **Fermer**, puis faites le geste 8.
> - « Tout effacer » n'a pas abouti, Elenchos s'est fermé, ou le geste 8 ouvre « Nomme ton cercle » : le compte existe encore. Rouvrez Elenchos, reprenez au geste 4, puis écrivez-nous.
>
> Écrivez-nous seulement : « Quitter puis Tout effacer : fait et filmé. Ensuite, « Aucun compte Elenchos ». »
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien, sans votre adresse Gmail, et sans aucune réponse du jeu.

**Morceau 7.3, après « Quitter puis Tout effacer : fait et filmé… »**

> **L'iPad, si vous en avez un** (facultatif, 20 minutes)
>
> Pas d'iPad sous la main, ou pas le temps ce soir ? Écrivez-nous seulement : « iPad : pas essayé. » Une phrase sur l'iPad sera alors retirée des notes pour Apple. Rien d'autre ne change.
>
> Si vous avez un iPad : Apple relit souvent sur iPad, et le jeu n'y a jamais tourné. Vous refaites le parcours une fois, sans filmer.
>
> 1. Sur l'iPad, installez **TestFlight** depuis l'App Store, avec le compte Apple qui a reçu l'invitation TestFlight ▲. Puis installez Elenchos depuis TestFlight ▲.
> 2. Sur l'iPad, ouvrez l'e-mail « Elenchos : lien du relecteur ». Touchez le lien longuement, puis **Copier** ▲, et collez-le dans une note. Ouvrez-le comme sur l'iPhone : par le menu, ou d'un coup bref.
> 3. Jouez le parcours : la carte, les trois textes, puis le même pseudo que sur l'iPhone, jamais le vôtre. Vérifiez que rien n'est coupé à l'écran, et que le clavier ne cache pas la case du pseudo.
> 4. À l'écran du compte, touchez **Continuer avec Apple**, et regardez la fenêtre d'Apple s'ouvrir. Fermez-la **sans confirmer**, par la croix ou par **Annuler** ▲. Si vous avez confirmé par erreur, ne touchez pas « Tout effacer », et écrivez-nous seulement : « iPad : Apple confirmé par erreur. »
> 5. Touchez **Continuer avec Google**, avec le même Gmail. Puis jouez Deviner et Répondre.
> 6. Allez dans **Moi** › **⚙ Réglages**. Ne touchez pas « Quitter » : ici, vous effacez le compte sans quitter le cercle. Lisez les trois lignes : le pseudo de la vidéo, Google, Cercle de démonstration, rien d'autre. Si l'une dit autre chose, ne touchez à rien, et écrivez-nous.
> 7. Alors seulement, touchez **Tout effacer**. Ici, l'écran parle de « tes cercles » : c'est normal. Il ne doit jamais parler d'Apple. S'il en parle, touchez **Annuler**, et écrivez-nous. Sinon, touchez **Tout effacer**.
>
> Écrivez-nous seulement : « iPad : essayé. » Si quelque chose était coupé, ou a coincé, ajoutez-le en quelques mots. Jamais de capture d'Elenchos.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien, sans votre adresse Gmail, et sans aucune réponse du jeu.

**Morceau 7.4, après « iPad : essayé. » ou « iPad : pas essayé. »**

> **Revenir dans votre compte, puis les vidéos sur le PC** (13 minutes : sur votre iPhone, puis sur votre PC personnel)
>
> 1. Sur l'iPhone, ouvrez Elenchos. Si l'écran « Retrouver ton compte » est encore affiché, touchez **Se connecter avec Apple**. Sinon, à l'accueil, touchez **J'ai déjà un compte**, puis **Se connecter avec Apple**. Passez Face ID ou tapez votre code. Jamais « Créer mon cercle » : il ouvrirait un second compte.
> 2. Vous retrouvez votre cercle et vos réponses, avec votre père s'il est déjà entré. Si ce n'est pas le cas, ne touchez à rien d'autre, et écrivez-nous seulement : « Je ne retrouve pas mon cercle. » Votre compte n'est pas effacé.
> 3. Allez dans **Moi** › **⚙ Réglages**. « Connexion » doit dire Apple, et la ligne des cercles doit montrer votre cercle. « Recevoir le message de 18h » doit être allumé : s'il est éteint, touchez-le. Puis coupez **Ne pas déranger**. Répondez au texte du jour, s'il vous attend. La révélation de votre cercle est tombée pendant la vidéo : vous la voyez maintenant.
> 4. Branchez l'iPhone au PC avec son câble, iPhone déverrouillé. Si l'iPhone le demande, touchez **Faire confiance**, puis tapez votre code ▲.
> 5. Sur le PC, ouvrez l'application **Photos** de Windows, puis **Importer**, depuis l'appareil branché ▲.
> 6. Ne laissez cochées que les quatre vidéos d'aujourd'hui ▲ : les deux du parcours, la révélation, puis « Quitter » et « Tout effacer ». Rien d'autre. Si vous avez refait un geste, prenez les vidéos du dernier essai. Lancez l'import.
> 7. Ouvrez le dossier où Windows les a rangées ▲. Vous devez y voir quatre vidéos. Retenez où est ce dossier : il servira ce soir.
>
> Écrivez-nous seulement : « Les vidéos sont sur mon PC. » Jamais les vidéos elles-mêmes.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien, sans votre adresse Gmail, et sans aucune réponse du jeu.

### Tâche 8 : la page de la version

**Morceau 8.1, avec le message « Tout est prêt pour l'envoi »**. *Note d'équipe : si ce message donne une nouvelle description (pas-à-pas 1.9), elle remplace le bloc du geste 4.*

> **La page de la version : les images et les textes** (8 minutes, sur votre PC personnel)
>
> 1. Dans App Store Connect, allez dans **Apps** › **Elenchos**, onglet **Distribution** ▲. Dans la colonne de gauche, ouvrez **1.0 Préparer la soumission** (1.0 Prepare for Submission) ▲. Vous remplissez la page de haut en bas.
> 2. Dans **Aperçus et captures d'écran** (App Previews and Screenshots) ▲, à l'emplacement de l'iPhone **6,9 pouces** (6.9" Display) ▲, glissez les quatre images du dossier `Elenchos captures`. Mettez-les dans l'ordre de leur numéro, de 1 à 4. Pas d'image d'iPad, ni de vidéo ici : les vidéos se joignent plus bas.
> 3. **Texte promotionnel** (Promotional Text) ▲ : copiez-collez
>    `Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. Chaque jour, une vraie proposition politique. Révélation à 18h.`
> 4. **Description** : copiez-collez tout le bloc, lignes vides comprises.
> ```text
> Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça.
>
> Chaque jour, une vraie proposition politique, résumée en trois lignes. Son auteur est masqué.
>
> • Tu donnes ton avis, de « Très défavorable » à « Très favorable », et la raison qui a le plus pesé pour toi.
> • Le lendemain, tu devines qui, dans ton cercle, a donné chaque réponse.
> • À 18h (heure de Paris), tout le cercle découvre qui avait dit quoi, le vrai vote des élus et l’auteur de la proposition.
> • Le dimanche, le cercle reçoit les titres de la semaine : Le Devin, qui a le mieux deviné ; Le Mystère, qui a le plus surpris ; Le Fidèle, qui a répondu à chaque texte.
> • Peu à peu, tes réponses dessinent ton portrait : où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté. Seul ton cercle le voit, sans aucun chiffre.
>
> ENTRE PROCHES
> Un cercle, c’est ta famille ou tes amis, de 3 à 10 personnes. Pour le créer, tu réponds à 3 textes, puis tu invites tes proches par un lien. Chacun commence par un défi : deviner tes 3 réponses. Tu peux jouer dans trois cercles au plus.
>
> TES RÉPONSES RESTENT ENTRE VOUS
> Seuls ton cercle et les proches que tu invites voient tes réponses. Elles ne sont jamais vendues, ni confiées à une IA. Pas de publicité. Tu peux tout effacer, quand tu veux, depuis le jeu.
>
> BON À SAVOIR
> Les propositions et leurs votes viennent des données publiques de l’Assemblée nationale. Les résumés et les raisons sont rédigés avec une IA, d’après le texte et les débats. Elenchos n’est pas lié à l’Assemblée nationale. Le jeu est gratuit, et fait pour l’iPhone.
> ```
> 5. **Mots-clés** (Keywords) ▲ : copiez-collez tel quel, sans aucune espace :
>    `jeu,quotidien,famille,amis,cercle,loi,assemblée,nationale,parlement,débat,quiz,devinette,défi`
> 6. **URL d'assistance** (Support URL) ▲ : copiez-collez
>    `https://elenchos.osc-fr1.scalingo.io/confidentialite`
>    **URL marketing** (Marketing URL) ▲ : laissez vide.
> 7. **Version** : `1.0`. **Copyright** : `2026`, suivi de vos prénom et nom tels qu'ils figurent sur votre compte développeur, sans le signe ©.
> 8. Cliquez sur **Enregistrer** (Save) ▲, en haut à droite. Puis envoyez-nous une ou deux captures de ce haut de page, comme d'habitude.
>
> **Si ça bloque**
> - Apple refuse la taille des images : arrêtez-vous, et envoyez-nous une capture de son message.
> - La page exige des images d'iPad : arrêtez-vous, et écrivez-le-nous.
>
> Écrivez-nous seulement : « Images et textes posés. »
>
> ▲ : un mot d'écran non vérifié. App Store Connect peut être en anglais : le mot anglais est entre parenthèses. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

**Morceau 8.2, après « Images et textes posés. »**

> **La version 28, celle que vous avez jouée** (7 minutes : sur votre iPhone, puis sur votre PC personnel)
>
> Apple appelle « Build » une version fabriquée de l'application. Vous choisissez celle que vous avez jouée lundi, et aucune autre.
>
> 1. Sur l'iPhone, ouvrez **TestFlight**, puis touchez **Elenchos**. Lisez le numéro, de la forme `1.0 (28)` ▲. S'il n'est pas 28, ou si TestFlight en montre plusieurs, arrêtez-vous. Écrivez-nous « TestFlight : », suivi du numéro de celle qui est installée.
> 2. Sur le PC, descendez dans la page jusqu'à **Build** ▲. Cliquez sur le bouton **+** ou sur **Ajouter un build** (Add Build) ▲. Choisissez `1.0 (28)`.
> 3. En principe, Apple ne pose pas de question sur le chiffrement. Si elle vient, à **Conformité à l'exportation** (Export Compliance) ▲, répondez **Aucun des algorithmes mentionnés ci-dessus** (None of the algorithms mentioned above) ▲.
> 4. **Game Center** : laissez décoché.
> 5. Passez sans le remplir le bloc **Informations pour la vérification de l'app** (App Review Information) ▲ : il vient au morceau suivant.
> 6. Sous ce bloc, **Publication de la version** (Version Release) ▲ : choisissez **Publier manuellement cette version** (Manually release this version) ▲. Une fois acceptée, la version attendra votre geste.
> 7. Laissez vides les étiquettes d'accessibilité (Accessibility Nutrition Labels) ▲, si la page les propose. **Nouveautés de cette version** (What's New in This Version) ▲ n'apparaît en général pas. Si la page le demande, copiez-collez :
>    `Première version d’Elenchos : crée ton cercle, invite tes proches, et rendez-vous chaque jour à 18h pour la révélation.`
> 8. Cliquez sur **Enregistrer** (Save) ▲. Puis envoyez-nous une capture de **Build** et une de **Publication de la version**, sans que le bloc **Informations pour la vérification de l'app** soit dans l'image.
>
> Jamais de capture du bloc **Informations pour la vérification de l'app** : il montrera votre téléphone et le lien.
>
> Écrivez-nous seulement : « Version 28 choisie. »
>
> ▲ : (même ligne qu'en 8.1)

**Morceau 8.3, après « Version 28 choisie. »**

> **Vos coordonnées et les vidéos, pour la personne d'Apple** (7 minutes, sur votre PC personnel)
>
> Ce bloc montrera votre téléphone, puis le lien. Seul Apple le voit. Ne nous envoyez jamais de capture de ce bloc, ni votre téléphone, ni votre adresse.
>
> 1. Ouvrez le bloc **Informations pour la vérification de l'app** (App Review Information) ▲.
> 2. **Connexion requise** (Sign-in required) ▲ : décochez. La personne d'Apple crée son compte elle-même.
> 3. **Coordonnées** (Contact Information) ▲ : vos prénom et nom ; votre téléphone, avec l'indicatif +33 ▲ ; et, comme e-mail, votre adresse de contact, celle qu'affiche la page de confidentialité.
> 4. **Pièce jointe** (Attachment) ▲ : joignez les quatre vidéos du dossier de ce soir, dans cet ordre : les deux du parcours, la révélation, puis « Quitter » et « Tout effacer ».
> 5. Si Apple n'en accepte qu'une partie, ou refuse leur poids ▲, joignez d'abord les deux du parcours, puis « Quitter » et « Tout effacer ».
> 6. Si la page n'a pas de champ **Pièce jointe**, ne joignez rien : ce champ n'est décrit que de mémoire.
> 7. Cliquez sur **Enregistrer** (Save) ▲.
>
> Copiez cette phrase. Si la vidéo « Quitter » et « Tout effacer » n'a pas pu être jointe, changez « jointe » en « pas jointe » :
> « Coordonnées posées. Vidéo Quitter et Tout effacer : jointe. »
>
> Nous vous envoyons ensuite le texte des notes, prêt pour votre cas.
>
> ▲ : un mot d'écran non vérifié. App Store Connect peut être en anglais : le mot anglais est entre parenthèses. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans votre téléphone ni votre adresse.

**Morceau 8.4, après la phrase de 8.3.** *Note d'équipe : à la place du repère, mettre un seul bloc, celui des « Notes à coller » ci-dessous, qui dépend de trois faits : l'iPad (7.3), l'ouverture du lien (6.3) et la vidéo jointe (8.3). Le porteur n'a rien à couper lui-même. La variante 1 ne vaut que si « iPad : essayé. » est venu seul : la phrase de l'iPad suppose un essai sans défaut (`sortie/juridique.md` 5.4). Si le porteur a ajouté un défaut, ou écrit « Portrait de Camille : pas vu. » (l'étape 4 des notes promet ce portrait), « Tout est prêt » ne part pas : l'équipe juge d'abord, et l'envoi avec un défaut connu est posé au porteur (D-188 point 4, D-102 point 3). Chaque retrait est dit au porteur en une ligne, en tête de ce morceau (D-102 point 1), puis reporté dans les quatre copies (D-117 point 4 d, D-190 point 6 ter).*

> **Les notes pour la personne d'Apple, puis le dernier coup d'œil** (8 minutes, sur votre PC personnel)
>
> Ces notes, en anglais, expliquent le jeu à la personne d'Apple. Vous y mettez vous-même le lien et votre adresse de contact. Nous ne les voyons jamais.
>
> 1. Copiez en entier le texte qui suit ces gestes. Collez-le dans le champ **Notes** (Notes) ▲, dans le même bloc.
> 2. Ouvrez sur le PC l'e-mail « Elenchos : lien du relecteur ». Ne cliquez pas sur le lien. Faites un clic droit dessus, puis **Copier l'adresse du lien** ▲. Si ce choix n'existe pas, sélectionnez tout le lien avec la souris, puis faites Ctrl+C.
> 3. Dans le champ **Notes**, sélectionnez `{REVIEW_LINK}`, accolades comprises, puis faites Ctrl+V. Le lien prend sa place.
> 4. Sélectionnez `{contact}`, sur la dernière ligne, accolades comprises. Tapez votre adresse de contact à sa place.
> 5. Vérifiez deux endroits. Après « review device: », le lien doit tenir d'un seul tenant et commencer exactement par `https://elenchos.osc-fr1.scalingo.io/invitation#lien=`. S'il commence autrement, arrêtez-vous, et écrivez-nous seulement : « Le lien des notes commence autrement. » Après « Contact: », vous devez lire votre adresse. Puis faites Ctrl+F et tapez `{` : la barre doit afficher `0/0` ▲. Faites de même avec `}`.
> 6. Cliquez sur **Enregistrer** (Save) ▲. Si Apple dit que le texte est trop long, n'en coupez rien. Écrivez-nous seulement : « Notes trop longues. »
> 7. Dernier coup d'œil, de haut en bas, sans rien changer : les quatre images dans l'ordre ; **Build** `1.0 (28)` ; **Connexion requise** décochée ; les vidéos jointes, si la page a ce champ ; **Publier manuellement cette version**.
>
> *[Ici, le bloc des notes choisi par l'équipe.]*
>
> Écrivez-nous seulement : « La page est remplie. » Jamais le lien, ni votre adresse, ni une capture de ce bloc.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans le lien.

#### Les notes à coller, pour le morceau 8.4

Version A (`sortie/juridique.md` 5.1), dans les deux variantes demandées.

**Variante 1, si le porteur a écrit « iPad : essayé. ».** C'est le texte de référence, mot pour mot :

```text
What Elenchos is
Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a member's link. Each day, the app shows one real bill or amendment voted on by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (9:00 am Pacific Time in winter). Over the weeks, the answers also draw each player's portrait on tensions such as security and freedom, without any number. The app is in French and designed for iPhone; on iPad it runs in iPhone compatibility mode.

How to review
1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. If it opens Safari instead, touch and hold the link and choose "Open in Elenchos". Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.
2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each entry text ends with an immediate reveal, so the core loop can be reviewed at any time.
3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed. You then join "Cercle de démonstration": its four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
4. Guess the demo members' answers from the previous day and answer today's text. In "Le Cercle", tap a member's face to see their portrait next to yours.
5. Weekly titles and rare badges need at least a week of play, temperaments about eight weeks: a new demo circle most likely shows none yet.
6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom. To start again, delete the account (step 7) and reopen the link.
7. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. It erases the account, answers and guesses at once; it is not a deactivation. With Sign in with Apple, an Apple sheet first asks you to confirm; closing it still erases everything. An attached video shows steps 6 and 7, with a Google account. Review accounts and their demo circles are also erased automatically after 30 days.

Privacy and data
Political opinions are the substance of the game. They are collected only after an explicit consent card, shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Circle members also see each other's portrait and labels such as "often neutral". The app never links a player to a party or a candidate. Answers are never sold, never used for advertising, never sent to any AI service, and are stored encrypted in France. No ads, no in-app purchases, no tracking. Bill summaries are written with AI help from the official texts and debates; the app says so.

User-written content
Players write only a nickname and a circle name, visible only to members of the same private circle. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Signaler un problème ("Report a problem"), which opens an e-mail.

Contact: {contact}
```

**Variante 2, si le porteur a écrit « iPad : pas essayé. ».** Seule la fin du premier paragraphe change, comme le recommande Juridique :

```text
What Elenchos is
Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a member's link. Each day, the app shows one real bill or amendment voted on by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (9:00 am Pacific Time in winter). Over the weeks, the answers also draw each player's portrait on tensions such as security and freedom, without any number. The app is in French and designed for iPhone.

How to review
1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. If it opens Safari instead, touch and hold the link and choose "Open in Elenchos". Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.
2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each entry text ends with an immediate reveal, so the core loop can be reviewed at any time.
3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed. You then join "Cercle de démonstration": its four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
4. Guess the demo members' answers from the previous day and answer today's text. In "Le Cercle", tap a member's face to see their portrait next to yours.
5. Weekly titles and rare badges need at least a week of play, temperaments about eight weeks: a new demo circle most likely shows none yet.
6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom. To start again, delete the account (step 7) and reopen the link.
7. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. It erases the account, answers and guesses at once; it is not a deactivation. With Sign in with Apple, an Apple sheet first asks you to confirm; closing it still erases everything. An attached video shows steps 6 and 7, with a Google account. Review accounts and their demo circles are also erased automatically after 30 days.

Privacy and data
Political opinions are the substance of the game. They are collected only after an explicit consent card, shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Circle members also see each other's portrait and labels such as "often neutral". The app never links a player to a party or a candidate. Answers are never sold, never used for advertising, never sent to any AI service, and are stored encrypted in France. No ads, no in-app purchases, no tracking. Bill summaries are written with AI help from the official texts and debates; the app says so.

User-written content
Players write only a nickname and a circle name, visible only to members of the same private circle. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Signaler un problème ("Report a problem"), which opens an e-mail.

Contact: {contact}
```

**Ce que change l'ouverture du lien (tâche 6).**
- « par le menu » : rien ne change. Le geste « Open in Elenchos » a été essayé.
- « par un toucher bref » : retirer de l'étape 1, dans l'une ou l'autre variante, exactement cette phrase, espace d'avant compris :
  ` If it opens Safari instead, touch and hold the link and choose "Open in Elenchos".`
  L'étape 1 se lit alors : `1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.`

**Ce que change la vidéo jointe (8.3).** Si le porteur écrit « pas jointe », retirer à l'étape 7 ` An attached video shows steps 6 and 7, with a Google account.`, espace d'avant compris. C'est le pas-à-pas 4.5 i.

**Taille.** La variante 1 fait 3 917 octets une fois posés le lien (96 signes) et l'adresse (28 signes), selon le compte fait par script (D-190 point 6 ter). J'ai compté à la main ce qu'enlève chaque retrait : 46 octets pour l'iPad, 83 pour « Open in Elenchos », 62 pour la vidéo, ce dernier chiffre venant de Juridique. Ces retraits ne font que réduire la taille.

### Tâche 9 : l'envoi

**Morceau 9, après « La page est remplie. »**

> **L'envoi, votre geste** (2 minutes, sur votre PC personnel)
>
> L'envoi est gratuit. Vous hésitez ? Ne cliquez pas, et dites-le-nous : l'envoi peut passer au mercredi 30. Après l'envoi, rien ne change chez Scalingo jusqu'à la réponse d'Apple, sauf en cas de fuite.
>
> 1. Écrivez-nous d'abord : « Allez-y pour l'envoi à Apple. » Cet accord ne vaut que pour aujourd'hui. Vous n'avez pas à attendre notre réponse.
> 2. Dans App Store Connect, tout en haut de la page de la version, cliquez sur **Ajouter pour vérification** (Add for Review) ▲.
> 3. Un panneau s'ouvre ▲. Cliquez sur **Soumettre à App Review** (Submit to App Review) ▲.
> 4. Si Apple affiche à la place une liste d'éléments manquants, arrêtez-vous. Envoyez-nous une capture de cette liste, rien d'autre.
> 5. Le statut passe à « En attente de vérification » (Waiting for Review) ▲.
> 6. Regardez l'heure.
>
> Écrivez-nous seulement : « Envoyé à Apple à [heure]. », par exemple « Envoyé à Apple à 20h10. »
>
> ▲ : un mot d'écran non vérifié. App Store Connect peut être en anglais : le mot anglais est entre parenthèses. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.

**Morceau 9 bis, dès « Envoyé à Apple à … »**

> **Jusqu'à la réponse d'Apple** (2 minutes de lecture)
>
> Merci. Le jeu est chez Apple. **Jusqu'à sa réponse** (souvent un à trois jours, peut-être plus pendant les fêtes ; Apple ne garantit aucun délai) :
> - Ne changez rien chez Scalingo, et ne redémarrez pas le serveur. Ne lancez aucune commande de l'outil de Scalingo. Seule exception : une fuite de données, ou un soupçon de fuite. Suivez alors la page « Si les données fuient ».
> - Gardez l'e-mail « Elenchos : lien du relecteur ».
> - Jouez comme d'habitude. La personne d'Apple est dans un cercle inventé : elle ne voit jamais le vôtre.
> - Ne répondez jamais seul à Apple. Si Apple vous écrit, envoyez-nous une capture du message entier. Ne touchez ni **Répondre** (Reply), ni **Soumettre à nouveau** (Resubmit), ni **Retirer de la vérification** (Remove from Review) ▲.
> - Si un e-mail « Apple » vous demande d'agir, ne cliquez pas sur ses liens. Ouvrez App Store Connect vous-même.
> - Si Apple dit oui, le statut devient « En attente de publication par le développeur » (Pending Developer Release) ▲. Ne publiez pas seul : attendez notre « vous pouvez publier ».
>
> Rien d'autre à faire : nous vous écrivons dès qu'Apple répond, ou demain matin pour un point.
>
> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez.
