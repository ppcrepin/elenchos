# Le lien pour la personne d'Apple (15 minutes, sur votre PC)

Ce lien sert à l'envoi sur l'App Store : la personne d'Apple qui relit le jeu en a besoin. Il pourra aussi vous servir, plus tard, à essayer le jeu seul : je vous expliquerai comment.

**Quand.** Aujourd'hui ou demain, d'une traite. Pas entre 17h30 et 18h30.

**Deux mots.**
- **Le relecteur** est la personne d'Apple qui essaie le jeu.
- **Le lien du relecteur** lui ouvre un cercle de démonstration. Ses membres et leurs réponses sont inventés. Le relecteur n'entre donc jamais dans votre cercle.

**Ce que ça coûte.** Une commande chez Scalingo, environ une minute : 0 € pendant l'essai gratuit, moins d'un centime après. Vous avez donné votre accord.

**Le signe ▲** marque un mot d'écran que je n'ai pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-moi ce que vous voyez.

**Ce que vous ne m'envoyez jamais**
- Le lien du relecteur, ni une capture où il se voit : la fenêtre PowerShell, l'onglet **Activity** de Scalingo.
- Vos mots de passe, vos codes à six chiffres, vos codes de secours.
- Les clés du serveur, votre fichier texte des clés, ni une capture de l'onglet **Environment** de Scalingo.
- Une capture d'Elenchos qui montre une réponse, la vôtre ou celle d'un proche. Je suis une IA, et le jeu promet qu'aucune réponse ne va à une IA.

Vous pouvez m'envoyer les phrases prévues dans ce guide, et les mots d'un message d'erreur.

---

**Avant de commencer (1 minute)**

- **La page de confidentialité s'affiche.** Sur votre PC, ouvrez `https://elenchos.osc-fr1.scalingo.io/confidentialite`. Vous devez y voir votre nom et votre adresse de contact. Si elle dit « Service indisponible. », arrêtez-vous et écrivez-le-moi.

Si votre application porte un autre nom que « elenchos » chez Scalingo, remplacez ce mot partout dans ce guide.

À avoir sous la main : votre PC, votre mot de passe de Scalingo et votre application de codes.

---

**Le lien, geste par geste**

*Installer l'outil de Scalingo (10 minutes)*

1. Dans votre navigateur, ouvrez `https://cli-dl.scalingo.com/release/scalingo_latest_windows_amd64.zip`. Un fichier se télécharge : c'est l'outil de Scalingo pour Windows.
2. Ouvrez votre dossier **Téléchargements**. Faites un clic droit sur ce fichier, puis **Extraire tout…** ▲, puis **Extraire** ▲.
3. Ouvrez le dossier qui vient d'apparaître, puis les dossiers qu'il contient, jusqu'à voir le fichier `scalingo.exe`. Windows l'affiche peut-être sans « .exe » ▲.
4. Dans cette fenêtre, cliquez dans la barre d'adresse, tout en haut, là où s'affiche le chemin du dossier. Tapez `powershell`, puis appuyez sur Entrée. Une fenêtre de commandes s'ouvre ▲ : c'est PowerShell, un outil de Windows.
5. Tapez `.\scalingo.exe --version`, puis Entrée. Une ligne avec un numéro de version doit s'afficher ▲. Si Windows demande une confirmation ▲, acceptez : c'est bien l'outil téléchargé au geste 1.

Pour coller une ligne de ce guide dans PowerShell : copiez-la ici, puis faites un clic droit dans la fenêtre, ou Ctrl+V ▲.

*Se connecter à Scalingo (2 minutes)*

6. Tapez `.\scalingo.exe login --password-only`, puis Entrée. L'outil pose trois questions ▲ :
   - « Username or email: » : tapez l'adresse e-mail de votre compte Scalingo, puis Entrée ;
   - « Password: » : tapez ou collez votre mot de passe de Scalingo, puis Entrée. Rien ne s'affiche pendant ce temps : c'est normal ;
   - « OTP: » : tapez le code à six chiffres de votre application de codes, puis Entrée.

   Vous devez lire « Hello », suivi de votre nom ▲. Vous êtes connecté.

*Fabriquer le lien (1 minute)*

7. Tapez cette ligne, guillemets compris, puis Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts"
   ```
   Quelques lignes de Scalingo défilent ▲. Au bout d'une minute environ, vous devez lire :
   « Le lien de relecture, valable 30 jours, pour la personne d’Apple qui relit le jeu : »
   Le lien est sur la ligne suivante. Il commence par `https://elenchos.osc-fr1.scalingo.io/invitation#lien=`, suivi de 43 signes : lettres, chiffres, parfois un tiret ou un tiret bas. Prenez-les tous, jusqu'au dernier. Le lien ne s'affiche qu'une fois.
8. Sélectionnez le lien en entier avec la souris : il peut déborder sur deux lignes de la fenêtre. Puis Ctrl+C ▲.
9. Dans votre messagerie, écrivez un e-mail à vous-même, avec pour objet « Elenchos : lien du relecteur ». Collez-y le lien. Regardez-le avant d'envoyer : il doit tenir d'un seul tenant, sans espace ni retour à la ligne, et commencer par `https://`. S'il est coupé en deux, effacez la coupure. Puis envoyez. Gardez cet e-mail un mois : le même lien servira pour la vidéo que vous tournerez plus tard pour Apple, puis pour l'App Store.
10. Revenez dans PowerShell. Tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

**Ne touchez pas ce lien sur votre iPhone.** Votre compte y est ouvert. Or le lien ne s'ouvre qu'à quelqu'un qui n'a pas de compte : l'écran vous dirait qu'il ne marche pas. Je vous dirai quand vous en servir.

*Si ça bloque*
- **Le geste 7 reste figé plus de trois minutes, ou finit par « timeout » ▲.** Votre réseau bloque peut-être la connexion. Fermez PowerShell, passez sur le partage de connexion de votre iPhone, puis refaites les gestes 4 à 10. Si cela bloque encore, écrivez-moi avant un troisième essai.
- **La commande se termine sans rien afficher, ou le lien ne commence pas par `https://elenchos.osc-fr1.scalingo.io/`.** Ne vous en servez pas, et écrivez-le-moi.
- **Mot de passe ou code refusé.** Refaites le geste 6.
- **Le geste 7 dit que l'application est introuvable ▲.** Vérifiez son nom sur le tableau de bord de Scalingo, et mettez-le à la place de `elenchos` dans la ligne du geste 7.
- **« L’outil n’a pas pu faire ce geste. »**, ou une phrase qui commence par « Il manque la base ». Arrêtez-vous, et recopiez-moi ces mots.
- **Le lien s'est perdu.** Scalingo garde une copie de ce que la commande a affiché, dans l'onglet **Activity** de votre application. Sinon, refaites les gestes 4 à 10 : un nouveau lien est créé, par une commande de plus, au même prix. Votre accord couvre une reprise ; au-delà, écrivez-moi d'abord.
- **Autre chose.** Recopiez-moi les mots de la fenêtre, sans mot de passe, ni code, ni lien.

---

**Quand c'est fait**, écrivez-moi seulement : « Lien fait. » Surtout pas le lien lui-même. Je vous écris alors la suite.

---

*Note d'équipe, à ne pas coller. Extrait de `docs/etape-6/sortie/etape3-relecture-apple.md`, partie 1, réduit après D-098 points 1 et 2 ; D-063, D-082. Relu par le Vérificateur (OK avec corrections mineures, faites : `rapports/lien-relecteur-seul-verificateur.md`).*
