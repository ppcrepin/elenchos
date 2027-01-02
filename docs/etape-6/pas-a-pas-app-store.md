# Envoyer Elenchos à Apple pour l'App Store : votre pas-à-pas

**Pour le mardi 29 décembre, le plan court `sortie/annonce-mardi-29.md` remplace ce document** (D-190). L'alerte du nettoyage et son essai sont reportés à après la réponse d'Apple (D-189) : ce qui en est dit ici ne vaut pas pour mardi.

*Mis à jour le 26 décembre pour la nouvelle version ; le 27 décembre, pour la version envoyée, celle qui suit la 25. Mis à jour le 28 décembre au soir, d'après le relevé de Cohérence (`rapports/chemin-pas-a-pas-28-decembre-coherence.md`).*

**En tout : environ 3 heures, en trois ou quatre fois**, sur votre PC et votre iPhone, plus le lien de coupure, s'il n'est pas déjà fait : 5 minutes, une vingtaine si l'outil de Scalingo n'est pas sur votre PC. Puis l'attente de la réponse d'Apple : quelques jours, sans garantie (partie 5). Puis 20 minutes le jour de la sortie (partie 6).

**Ce que ça coûte.** Rien chez Apple : votre compte développeur est déjà payé, et l'envoi est gratuit. Chez Scalingo, les commandes des parties 2 et 6 lancent une copie du serveur pendant environ une minute : 0 € pendant l'essai gratuit, moins d'un centime après (environ 0,0004 € la minute, d'après la page des tarifs de Scalingo lue le 23 décembre). Vous les avez acceptées le 23 décembre (1.8). L'hébergement, lui, reste gratuit jusque vers le 20 janvier, puis coûte environ 26 € par mois : la question vous sera posée le 13 janvier. La vidéo de la partie 3 ne vous coûte rien : votre compte et votre cercle restent.

**Deux choix de l'équipe** : la catégorie (4.1) et le pays (4.3). Vous les avez validés le 22 décembre : remplissez ces deux champs comme écrit.

**Sommaire et déroulé**

| Quand | Vous faites | Durée |
|---|---|---|
| Avant le jour de l'envoi, quand vous voulez | 4.1 à 4.3 : les trois premières pages de la fiche | 25 min |
| Avant le jour de l'envoi, quand vous voulez | 4.4 : la page « Confidentialité de l'app », avec cinq types (l'e-mail vient après la sortie) | 15 min |
| Avant l'envoi, dès le message de l'équipe, au plus tard avant midi le jour de l'envoi | 1.3 : installer la nouvelle version depuis TestFlight, puis la jouer un soir : votre réponse avant 18h, puis la révélation | 15 min |
| Le jour de l'envoi, le matin | 1. Avant de commencer, puis 2. Le lien du relecteur, s'il n'est pas déjà fait | 25 min |
| Le jour de l'envoi, avant 17h | 3.1 à 3.3 : votre déconnexion, puis le parcours du relecteur, filmé | 30 min |
| Le jour de l'envoi, à partir de 18h30 | 3.4 à 3.8 : la révélation filmée, « Quitter » puis « Tout effacer » avec le compte de la vidéo, filmés, l'iPad, le retour dans votre compte, les vidéos sur le PC | 45 min |
| Le jour de l'envoi, le soir | 4.5 et 4.6 : la page de la version ; puis 5. L'envoi | 35 min |
| Quand Apple a dit oui, un matin de semaine | 6. La sortie, puis deux gestes de rangement | 20 min |

**Le jour de l'envoi** suit au moins un soir où vous avez joué la nouvelle version : votre réponse avant 18h, puis la révélation (1.3). Ce soir peut être celui de l'envoi. La révélation que vous filmez (3.4) a lieu à 18h le jour même. Les deux révélations demandées en 1.1 ont eu lieu le jeudi 24 et le vendredi 25. La version à envoyer est la 28. Elle est sur votre iPhone depuis le lundi 28 vers 14h20, et vous y avez répondu ce jour-là : le jour de l'envoi est au plus tôt le mardi 29. Vous choisissez le jour, l'équipe vous dit jusqu'à quand les textes d'avance tiennent (1.9).

**Quatre règles, pour tout ce qui suit.**
1. **Une capture à l'équipe à la fin de chaque page d'App Store Connect**, comme d'habitude. Jamais une capture qui montre une clé, un mot de passe, un code, un QR code, l'onglet **Environment** de Scalingo, l'onglet **Logs** de Scalingo ou le lien du relecteur (partie 2). Pour les Logs, vous nous écrivez seulement les mots demandés. **Jamais une capture d'Elenchos qui montre une réponse**, la vôtre ou celle d'un proche : cette conversation est tenue par une IA, et le jeu promet qu'aucune réponse ne va à une IA.
2. **Le bouton d'envoi (5.1) ne se touche pas sans votre « allez-y » écrit du jour**. Les pages 4.1 à 4.4 se remplissent avant.
3. **Vous ne répondez jamais seul à Apple** (5.4).
4. **Un écran qui ne ressemble pas à ce guide** : arrêtez-vous, et écrivez-nous ce que vous voyez.

> **Les écrans d'Apple sont décrits de mémoire (▲).** L'équipe n'a pas accès à App Store Connect. Chaque nom d'écran est donné en français tel que nous pensons qu'Apple l'affiche, suivi du mot anglais d'Apple entre parenthèses. ▲ veut dire : le mot français n'est pas sûr. Si votre écran dit autre chose à la même place, suivez l'écran ; s'il n'y a rien de ressemblant, arrêtez-vous.

**Trois mots, une fois pour toutes.**
- **La fiche** : la page d'Elenchos dans App Store Connect. C'est elle que les gens verront sur l'App Store.
- **Le relecteur** : la personne d'Apple qui joue au jeu avant de l'accepter.
- **Build** : Apple appelle ainsi une version fabriquée de l'application, celle que vous avez installée par TestFlight. Elle porte un numéro, par exemple `1.0 (12)`.

**À avoir sous la main** : votre PC ; votre iPhone, avec TestFlight et Elenchos ; le câble de l'iPhone ; un iPad si vous en avez un ; vos accès à App Store Connect et à Scalingo, avec votre application de codes ; votre numéro de téléphone ; votre adresse de contact (celle de `RESPONSABLE_CONTACT`) ; l'adresse et le mot de passe de votre compte Gmail, celui de la connexion avec Google (3.1).

---

## 1. Avant de commencer (10 minutes, 0 €)

Neuf conditions. S'il manque une des huit premières, on ne commence pas (pour 1.6 : sauf si vous avez choisi, par QCM, de sortir avec Apple seul). La neuvième, votre « allez-y », peut venir plus tard dans la journée : sans elle, seul l'envoi (5.1) attend.

### 1.1 Deux révélations faites (rien à faire)
Les deux premières révélations de 18h ont eu lieu, et vous avez envoyé vos lignes du soir (premier pas-à-pas, `docs/etape-6/pas-a-pas-etape1.md`, 5.4). Ce sont celles du jeudi 24 et du vendredi 25 à 18h. Chaque révélation porte sur le texte de la veille : celle du jeudi 24 demandait votre réponse du mercredi 23, celle du vendredi 25 votre réponse du jeudi 24, chaque fois avant 18h. Si l'une de ces réponses a manqué, ou si l'iPhone était éteint un de ces soirs, dites-le-nous : on compte un soir de plus. La révélation filmée le jour de l'envoi (3.4), elle, se passe dans le cercle de démonstration, sans votre réponse.

### 1.2 Les nouvelles captures (5 min, 0 €)
L'équipe a refait les quatre images de la fiche sur la nouvelle version du jeu. Les images 1 à 3 suivent un même vrai texte, celui du deuxième jour du jeu : on y répond, le lendemain on devine, puis vient la révélation de 18h. Ce texte est déjà révélé à tout le monde. Une image ne montre jamais le texte en cours le jour où elle est faite. Aucun nom de député, de parti ni d'autre vraie personne n'y figure. L'image 4, les titres du dimanche, ne montre aucun texte. Les proches et leurs réponses, sur les images, restent inventés.

**Les légendes sont posées sur les images par l'équipe.** App Store Connect n'a pas de champ pour elles : vous ne tapez rien.

Les images sont prêtes. L'équipe vous écrit comment les récupérer sur votre PC ▲.
1. Rangez-les dans un dossier de votre PC, par exemple `Elenchos captures`. Ce sont quatre fichiers, numérotés : `1-question-du-jour`, `2-deviner`, `3-revelation-18h`, `4-titres-du-dimanche`.
2. Ouvrez chacune et regardez. Vous devez voir un seul texte, « Parkings gratuits dans les hôpitaux publics », quatre proches inventés, Camille, Hugo, Inès et Paul, et un cercle nommé « Famille ». Trois contrôles : **aucun nom ni visage de député, de candidat ou de parti** (`juridique.md`, « Pour vous ») ; **aucun de ces prénoms n'est celui d'un de vos proches qui joue, et « Famille » n'est pas le nom de votre cercle** ; **aucune réponse n'est la vôtre**. Si l'un des trois ne tient pas, écrivez-nous seulement lequel, sans autre détail, et n'allez pas plus loin : l'équipe refait les images.

### 1.3 Le numéro de la version que vous avez jouée (2 min, 0 €)
Sur votre iPhone, ouvrez **TestFlight**, puis touchez **Elenchos** : la version s'affiche sous la forme `1.0 (N)`, où N est un nombre ▲. Notez-le. C'est cette version-là, et aucune autre, que vous choisirez en 4.5 (fiche technique, partie 5). Si TestFlight en montre plusieurs, arrêtez-vous, et écrivez-nous « TestFlight : » suivi du numéro installé.

La version à envoyer est `1.0 (28)`, installée le lundi 28. Jouez-la au moins un soir avant l'envoi : répondez au texte du jour avant 18h, puis regardez la révélation. Regardez aussi Le Cercle, en touchant le visage d'un proche, et **Moi** › **⚙ Réglages**. Dans Réglages, regardez sans toucher : la nouvelle version ajoute « Quitter » sur la ligne de votre cercle. Ne touchez ni « Quitter », ni « Tout effacer ». Une version plus ancienne, même installée, ne part pas. La 25, celle du dimanche 27, en fait partie : elle sert aux essais et à votre premier soir de jeu.

**Le jour de son arrivée** : fait le lundi 28. La 28 est installée vers 14h20, puis vous avez répondu au texte du jour avec elle.

### 1.4 La page de confidentialité (2 min, 0 €)
Sur votre PC, ouvrez `https://elenchos.osc-fr1.scalingo.io/confidentialite` (avec le nom choisi en 3.4 du premier pas-à-pas, s'il est autre). Apple la lit, et la fiche y renvoie deux fois (4.4 et 4.5).
- Vous devez y voir votre nom et votre adresse de contact, et aucune phrase sur « le test ».
- Elle doit dire : « Ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté ». C'est le cas depuis la mise en ligne du 25 décembre.
- Si elle dit « Service indisponible », un des trois réglages `RESPONSABLE`, `RESPONSABLE_PRENOM` ou `RESPONSABLE_CONTACT` manque chez Scalingo (fiche technique, partie 3) : écrivez-le-nous.

### 1.5 Vos réponses aux « Dix choix » (rien à faire)
Vous avez répondu « Oui, tout valider » le 22 décembre. Rien à faire.

### 1.6 Google est réglé (rien à faire)
5.5 du premier pas-à-pas est faite. Sinon, l'envoi attend. Envoyer la 1.0 sans Google changerait un de vos choix : c'est vous qui tranchez, par un QCM.

### 1.7 La page « si les données fuient », et le lien de coupure (5 min, avant l'envoi)
L'équipe vous a remis cette page le 23 décembre, et vous avez répondu à sa question. Elle vous revient à jour avec le morceau du lien de coupure : relisez-la une fois, puis écrivez-nous « Lien de coupure fait. Page des fuites relue. », ou « Page des fuites relue. » seul si le lien était déjà fait.

L'essai d'arrêt du jeu ne se fera pas à la main : vous l'avez demandé. À sa place, un lien de coupure est construit et relu. Vous l'avez retenu le 26 décembre, avec son coût. Il se fabrique avant l'envoi, jamais de 17h30 à 18h30, jamais pendant la relecture d'Apple : le lundi 28 après 18h30, ou le mardi 29 au matin.

### 1.8 Le prix des commandes Scalingo (rien à faire)
Vous avez accepté, le 23 décembre, les commandes des parties 2 et 6 : le lien (2.3), une reprise s'il se perd, puis l'effacement des comptes des relecteurs et le retrait du lien (6.3). Chacune : 0 € pendant l'essai gratuit, moins d'un centime après. Cet accord ne vaut pour aucune autre dépense.

### 1.9 La vérification de l'équipe, puis votre « allez-y » (1 min)
Le jour de l'envoi, l'équipe vérifie ce qu'Apple va regarder (fiche technique, partie 5), notamment :
- que le serveur répond, et qu'il sert le fichier qui fait ouvrir l'application par un lien (vu le lundi 28 : notre serveur le sert, et Apple en a une copie ; vous le constatez encore en 3.3, quand le lien ouvre l'application) ;
- **qu'il reste au moins 21 jours de textes devant le jeu** : sinon, le relecteur pourrait tomber sur un soir sans texte ;
- que les réglages à poser avant la relecture le sont, puisque rien ne change chez Scalingo pendant elle (5.3) : la version minimale, posée le lundi 28, et le lien de coupure, qui a son guide. L'alerte du nettoyage est reportée : elle n'est pas due avant l'envoi. L'équipe vérifie aussi, avec vous, que `COMPTE_PORTEUR` est absent chez Scalingo et que les journaux du routeur sont éteints.

Puis elle vous écrit « Tout est prêt pour l'envoi ». Son message garde une ligne sur les notes : elles vous arrivent prêtes à coller, en un seul bloc. Il dit si une phrase en est retirée (4.5 i). Si la description de 4.5 c a changé depuis ce guide, il vous donne la nouvelle ; sinon, collez celle de 4.5 c.

Ensuite seulement, vous écrivez dans la conversation :
> Allez-y pour l'envoi à Apple.

Sans cet « allez-y », vous pouvez faire les parties 2 à 4, mais pas toucher le bouton d'envoi (5.1). Il vaut pour ce jour-là. Un nouvel envoi, par exemple après une correction demandée par Apple, en demande un nouveau.

---

## 2. Le lien du relecteur d'Apple (15 minutes la première fois, puis 3 minutes ; 0 € pendant l'essai gratuit, moins d'un centime après)

Si vous avez déjà fabriqué le lien avec le guide court, passez à la partie 3 : le même lien sert. N'en fabriquez pas un second. Là où ce guide dit « l'e-mail de 2.3 » ou « le lien de 2.3 », c'est votre e-mail « Elenchos : lien du relecteur ».

Le relecteur d'Apple doit pouvoir jouer sans jamais entrer dans un vrai cercle. Ce lien lui ouvre un cercle de démonstration, aux membres et aux réponses inventés. Il se fabrique par une commande sur le serveur. Le tableau de bord de Scalingo n'a pas de bouton pour cela : il faut l'outil de Scalingo, dans PowerShell, la fenêtre de commandes déjà présente sur votre PC (rapport du serveur, partie 4).

Le lien s'affiche une seule fois. Il vaut 30 jours et sert à plusieurs relectures. Vous vous en servirez aussi pour la vidéo (partie 3).

Les gestes sous Windows n'ont jamais été essayés sur un PC : les ▲ de cette partie le signalent.

### 2.1 Installer l'outil de Scalingo (une seule fois, 10 min, 0 €)
1. Sur votre PC, ouvrez `https://cli-dl.scalingo.com/release/scalingo_latest_windows_amd64.zip`. C'est le lien de la documentation de Scalingo, pour Windows 64 bits. Le fichier se télécharge.
2. Dans **Téléchargements** : clic droit sur le fichier, **Extraire tout…**, puis **Extraire**. Ouvrez le dossier extrait, jusqu'à voir le fichier `scalingo` (ou `scalingo.exe`) ▲.
3. Dans ce dossier, cliquez dans la barre d'adresse, en haut de la fenêtre, là où s'affiche le chemin. Tapez `powershell`, puis Entrée. Une fenêtre de commandes s'ouvre, déjà placée dans ce dossier ▲.
4. Tapez `.\scalingo.exe --version`, puis Entrée. Un numéro de version s'affiche. Si Windows vous demande une confirmation, il s'agit bien de l'outil téléchargé chez Scalingo au geste 1 ▲.

Pour coller une ligne de ce guide dans PowerShell : copiez-la ici, puis faites un clic droit dans la fenêtre ▲.

### 2.2 Se connecter (2 min, 0 €)
5. Tapez `.\scalingo.exe login --password-only`, puis Entrée.
   - À « Username or email: », tapez l'adresse e-mail de votre compte Scalingo, puis Entrée.
   - À « Password: », tapez votre mot de passe de Scalingo, puis Entrée. Rien ne s'affiche pendant que vous tapez : c'est normal.
   - À « OTP: », tapez le code à six chiffres de votre application de codes (premier pas-à-pas, 3.2), puis Entrée.
   - « Hello …, nice to see you! » : vous êtes connecté.

### 2.3 Fabriquer le lien (1 min ; 0 € pendant l'essai gratuit, moins d'un centime après)
6. Vous avez accepté ce prix (1.8). Tapez la ligne suivante, guillemets compris, puis Entrée. Si votre application Scalingo ne s'appelle pas `elenchos` (premier pas-à-pas, 3.4), remplacez ce mot.
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts"
   ```
   Scalingo démarre une copie du serveur, ce qui prend de quelques secondes à une minute. Puis le lien s'affiche, une seule fois.
7. **Envoyez-vous le lien par e-mail, à vous-même, tout de suite.** Pour le copier : sélectionnez-le avec la souris, puis Ctrl+C ou clic droit ▲. Il vous servira sur l'iPhone (3.1) et dans la fiche (4.5 i). Gardez cet e-mail tant que le lien sert (6.3). Ensuite, tapez `.\scalingo.exe logout`, puis Entrée, et fermez la fenêtre.

Si le lien se perd, rouvrez PowerShell dans le dossier de l'outil (2.1, geste 3), puis refaites les gestes 5 à 7 : un nouveau lien est créé. Votre accord couvre une reprise ; au-delà, écrivez-nous d'abord. Scalingo garde une copie de ce que la commande affiche, lisible par vous seul dans l'onglet **Activity** de l'application.

**Ne touchez pas ce lien sur votre iPhone avant 3.3.** Jusqu'à 3.2, vous y êtes connecté à votre compte. Or le serveur n'ouvre ce lien que sur un téléphone où personne n'est connecté : l'écran vous dirait que le lien ne marche pas.

### 2.4 Si ça bloque
- **Le geste 6 reste figé ou finit par « timeout ».** Votre réseau bloque une porte dont la commande a besoin (le port 5000, d'après la documentation de Scalingo). Essayez depuis un autre réseau, par exemple le partage de connexion de votre iPhone. Si cela bloque encore, écrivez-nous avant un troisième essai.
- **Mot de passe ou code refusé** : refaites le geste 5.
- **Autre chose** : une capture de la fenêtre, sans mot de passe, ni code, ni le lien, et on regarde ensemble.

---

## 3. La vidéo pour le relecteur (environ 1 heure, en deux fois, 0 €)

**Pourquoi.** Le premier risque après la règle des données sensibles, c'est que le relecteur d'Apple n'arrive pas à entrer dans le jeu (`juridique.md`, « Limites », risque 2). De courtes vidéos de l'écran, jointes à la fiche, lui montrent le chemin. Vous y verrez aussi Deviner et une révélation à plusieurs, avec quatre membres inventés.

**Ce que ça coûte** : rien. Votre compte, votre cercle et vos réponses restent. Vous filmez avec un compte de passage, créé avec Google (plus bas : « le compte de la vidéo »), que vous effacez le soir même (3.5).

> **Un seul vrai danger : toucher votre vrai compte.** « Quitter » vous sortirait de votre cercle : pour y revenir, il faudrait une nouvelle invitation, et vos titres passés ne seraient plus dans Moi. « Tout effacer » effacerait votre compte et vos réponses. Vous ne touchez « Quitter » qu'en 3.5. Vous ne touchez « Tout effacer » qu'en 3.5, puis en 3.6 si vous avez un iPad. Chaque fois avec un compte de passage, et seulement après avoir lu trois lignes dans Réglages : « Pseudo » montre le pseudo de la vidéo, « Connexion » dit Google, la ligne des cercles dit Cercle de démonstration, rien d'autre. Sinon, ne touchez à rien. Deux derniers filets : l'écran « Quitter … ? » porte le nom du cercle, et l'écran « Tout effacer ? » ne parle d'Apple que dans votre vrai compte.

**Votre père dans Chrome** : il peut déjà être dans votre cercle. Cette vidéo ne le touche pas. S'il joue ce jour-là, la révélation de 18h de votre cercle tombe pendant votre vidéo : vous la verrez en revenant dans votre compte (3.7). Vos proches sur iPhone, eux, entrent à la sortie, par l'App Store.

**Il vous faut la connexion avec Google** (1.6). Sans elle, seul Apple est proposé, et cette partie ne peut pas se faire : écrivez-nous.

**Apple verra les réponses que vous donnez dans les vidéos.** Vous les donnez avec le compte de passage, effacé le soir même. Ni les vidéos ni une capture de ces écrans ne nous sont envoyées (règle 1).

### 3.1 Préparer l'iPhone (5 min, 0 €)
1. Activez **« Ne pas déranger »**, depuis le Centre de contrôle (glissez depuis le coin en haut à droite), bouton **Concentration** ▲. Sinon, vos notifications personnelles apparaîtraient dans la vidéo.
2. Vérifiez que le Centre de contrôle a le bouton **« Enregistrement de l'écran »** (un rond dans un cercle) ▲. S'il manque : **Réglages › Centre de contrôle**, ajoutez-le ▲.
3. Ouvrez sur l'iPhone l'e-mail de 2.3. Touchez le lien longuement, puis **« Copier »** ▲ ; ne le touchez pas d'un coup bref. Ouvrez **Notes**, créez une note, collez-y le lien.
4. Ayez sous la main l'adresse et le mot de passe de votre compte Gmail, celui de la connexion avec Google. Il n'est lié à aucun compte Elenchos : l'écran vous l'a dit quand vous avez essayé Google (premier pas-à-pas, 5.5).

### 3.2 Vous déconnecter (2 min, avant 17h, 0 €)
1. Si ce n'est pas déjà fait, répondez au texte du jour dans votre compte. Vous n'y revenez que le soir, après 18h30 (3.7).
2. Elenchos › **Moi** › **⚙ Réglages**, en haut à droite. Puis **Me déconnecter**, à droite de « Connexion : Apple ». « Quitter » est juste en dessous, sur la ligne de votre cercle. L'écran qui s'ouvre doit dire « Te déconnecter ? » : alors seulement, touchez **Me déconnecter**. S'il dit autre chose, « Quitter … ? », « Quel cercle quitter ? » ou « Tout effacer ? », touchez **Annuler** ou **Fermer**, puis recommencez. Rien n'est effacé : votre cercle et vos réponses restent, avec votre père s'il est déjà entré.
3. Elenchos revient à l'accueil. Ne touchez ni « Créer mon cercle » ni « J'ai déjà un compte ».

### 3.3 Le parcours, filmé en deux vidéos (25 min, avant 17h, 0 €)
1. Centre de contrôle, bouton **« Enregistrement de l'écran »** ▲. Un compte à rebours de trois secondes, puis l'enregistrement commence.
2. Dans Notes, **touchez le lien longuement**. Si le menu propose **« Ouvrir dans Elenchos »** (Open in Elenchos) ▲, choisissez-le. Sinon, levez le doigt et touchez le lien d'un coup bref. Retenez lequel a marché : les notes pour Apple citent ce geste (4.5 i) ▲.
3. Elenchos s'ouvre sur l'invitation de Camille ▲. Jouez comme un nouveau venu :
   - le premier texte s'affiche seul : lisez-le, puis touchez **Donner mon avis** ;
   - à « Ton avis ? », touchez une position : la carte d'accord s'ouvre. Lisez-la, puis acceptez. Vous revenez à « Ton avis ? », votre position déjà choisie ;
   - puis la raison (« Qu'est-ce qui a le plus pesé ? »), puis votre pari sur la réponse de Camille, puis la révélation immédiate ;
   - de même pour les deux textes suivants, sans la carte.
4. L'écran du compte s'ouvre. Tapez un pseudo qui n'est pas le vôtre, par exemple Dominique : vous reconnaîtrez ainsi le compte de la vidéo dès l'onglet Moi. Évitez Camille, Sacha, Alex et Morgan : ces pseudos sont déjà pris dans ce cercle. L'écran montre aussi « Continuer avec Apple » et « Continuer avec Google ». Laissez-le deux secondes à l'écran.
5. Arrêtez l'enregistrement : touchez le témoin rouge en haut de l'écran, puis **« Arrêter »** ▲. La page de Google montrerait votre adresse, et Google peut vous faire passer par votre boîte Gmail. Rien de cela ne doit être filmé.
6. Touchez **Continuer avec Google**. Ne touchez pas « Continuer avec Apple » : il vous ramènerait dans votre vrai compte.
7. Tapez votre adresse Gmail et votre mot de passe. Si Google demande une confirmation ou un code, donnez-le. Puis touchez **Continuer** ▲.
8. Elenchos doit afficher en haut « Tu as rejoint Cercle de démonstration. ». S'il montre autre chose, votre cercle par exemple : arrêtez-vous, ne touchez pas « Tout effacer », et écrivez-nous les mots de l'écran.
9. Relancez l'enregistrement. Jouez **Deviner** : les réponses d'hier de Camille, Sacha, Alex et Morgan. Puis **Répondre** : le texte du jour, son avis, puis sa raison, chacun sur son écran. Puis, dans **Le Cercle**, touchez le visage de Camille : son portrait s'ouvre à côté du vôtre. Revenez. S'il ne s'ouvre pas, ou s'il est vide, continuez, et dites-le-nous au geste 11.
10. Arrêtez l'enregistrement. Vous avez maintenant deux vidéos dans **Photos**. Vous pouvez couper « Ne pas déranger » jusqu'au soir.
11. Écrivez-nous une ligne :
    > Parcours filmé, compte de la vidéo créé avec Google. Le lien s'est ouvert par le menu (ou : par un toucher bref).

**En cas de souci :**
- **L'écran dit que le lien ne marche pas** : vous êtes sans doute encore connecté. Refaites 3.2, puis reprenez au geste 1.
- **Vous avez touché « Continuer avec Apple »** : vous êtes dans votre vrai compte, et rien n'y est perdu. Ne touchez pas « Tout effacer ». Refaites 3.2, puis reprenez au geste 1.
- **Le lien ouvre Safari** : arrêtez l'enregistrement, et écrivez-nous « Le lien ouvre Safari. » L'équipe vous guide ; l'envoi attend.
- **Autre chose bloque** : arrêtez l'enregistrement, et écrivez-nous les mots de l'écran.

### 3.4 À partir de 18h30 : la révélation, filmée (5 min, 0 €)
La révélation est là dès 18h. Commencez quand même à 18h30 : par prudence, rien de cette partie ne se fait entre 17h30 et 18h30.
1. Remettez « Ne pas déranger », puis lancez l'enregistrement.
2. Ouvrez Elenchos : la révélation du cercle de démonstration vous attend ▲. Suivez-la jusqu'au bout. Ce soir, le message de 18h, s'il arrive, vient de ce compte-là : c'est normal.
3. Arrêtez l'enregistrement. Une troisième vidéo est rangée dans Photos.

### 3.5 Quitter le cercle, puis tout effacer : l'essai d'avant l'envoi, filmé (5 min, à partir de 18h30, 0 €)

Apple demande qu'on trouve sans peine où effacer son compte. Le relecteur le cherchera après avoir quitté le cercle de démonstration, quand il n'a plus d'onglet Moi. Vous essayez ce chemin avant lui, avec le compte de la vidéo, et vous le filmez. **Jamais avec votre compte : « Quitter » vous sortirait de votre cercle, et « Tout effacer » effacerait tout.**

Faites-le le même soir, juste après 3.4. « Ne pas déranger » reste en place.

1. **Avant de filmer, vérifiez le compte.** Elenchos › **Moi** › **⚙ Réglages**, en haut à droite. Lisez trois lignes : **« Pseudo » montre le pseudo de la vidéo (3.3, geste 4), « Connexion » dit Google, et la ligne des cercles dit Cercle de démonstration, rien d'autre.** Si vous voyez votre pseudo, Apple ou le nom de votre cercle, vous êtes dans votre vrai compte : ne touchez à rien, et écrivez-nous.
2. Touchez **← Moi**, en haut à gauche. Puis lancez l'enregistrement.
3. Touchez **⚙ Réglages**. Sur la ligne des cercles, touchez **Quitter**, le dernier des trois mots à droite.
4. L'écran « Quitter Cercle de démonstration ? » s'ouvre. **Si le titre porte un autre nom, touchez Annuler**, arrêtez l'enregistrement, et écrivez-nous. Sinon, laissez l'écran deux secondes, puis touchez **Quitter**.
5. L'écran « Nomme ton cercle » s'ouvre, sans les onglets du bas. Il dit « Tu n'es plus dans aucun cercle. ». Ne touchez ni la case du nom, ni « Créer le cercle ». Touchez **Réglages**, juste au-dessus de « Créer le cercle ».
6. Les Réglages s'ouvrent, avec **← Retour** en haut à gauche. « Connexion » dit Google, et la ligne des cercles n'y est plus. Touchez **Tout effacer**, en bas de la liste.
7. L'écran « Tout effacer ? » s'ouvre. **Il ne doit dire que deux choses : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. », puis une phrase sur les copies de secours.** S'il parle d'Apple, ou de « tes cercles », touchez **Annuler**, arrêtez l'enregistrement, et écrivez-nous. Sinon, laissez l'écran deux secondes, puis touchez **Tout effacer**. Aucune fenêtre d'Apple ne s'ouvre : c'est normal.
8. L'écran dit « C'est effacé. », et qu'Elenchos reste dans les connexions de votre compte Google, sans aucune donnée du jeu. Il n'y a rien à faire chez Google. Laissez l'écran deux secondes, puis arrêtez l'enregistrement : une quatrième vidéo est rangée dans Photos. L'écran dit aussi que vous pouvez supprimer l'application : ne le faites pas, vous en avez besoin en 3.7. Touchez **Fermer**.
9. **La preuve, sans filmer (1 min).** Elenchos est revenu à l'accueil. Touchez **J'ai déjà un compte**, puis **Continuer avec Google**, avec votre compte Gmail. L'écran doit dire « Aucun compte Elenchos n'est lié à ce compte Google. ». Ne touchez ni « Créer mon cercle », ni « Se connecter avec Apple ».
10. Écrivez-nous une ligne :
    > Quitter puis Tout effacer : fait et filmé. Ensuite, « Aucun compte Elenchos ».
    Ou ce qui a coincé, avec les mots de l'écran.

**En cas de souci :**
- **Après « Quitter », l'écran dit « Tu n'es plus dans aucun cercle. » avec un bouton Continuer** : touchez-le. « Nomme ton cercle » suit : reprenez au geste 5.
- **« Nomme ton cercle » n'a pas de ligne « Réglages »** : ce n'est pas la bonne version de l'application. Arrêtez l'enregistrement, ne créez pas de cercle, et écrivez-nous.
- **« Tout effacer » n'a pas abouti**, ou Elenchos s'est fermé : rouvrez Elenchos. Si « Nomme ton cercle » revient, reprenez au geste 5. Ne laissez pas ce compte en l'état : écrivez-nous.
- **L'écran dit « On ne sait pas si c'est effacé. »** : touchez **Fermer**, puis faites le geste 9.
- **Au geste 9, Elenchos ouvre « Nomme ton cercle »** : le compte existe encore. Reprenez au geste 5, puis écrivez-nous.

### 3.6 Sur un iPad, si vous en avez un sous la main (20 min, 0 €)
Le même parcours, une fois, sans le filmer : Apple relit souvent sur iPad, et le jeu n'y a jamais tourné. Faites-le **après 3.5** : votre compte Gmail doit d'abord être libéré du compte de la vidéo.
1. Sur l'iPad, installez **TestFlight** depuis l'App Store. Il doit être ouvert avec le compte Apple qui a reçu l'invitation TestFlight ▲ (même geste qu'en 5.3, geste 2, du premier pas-à-pas). Installez Elenchos depuis TestFlight ▲.
2. Mettez le lien dans Notes, comme en 3.1 (geste 3), puis ouvrez-le comme en 3.3 (geste 2).
3. Jouez le parcours de 3.3 : la carte, les trois textes, puis le même pseudo qu'en 3.3, jamais le vôtre. À l'écran du compte, touchez **Continuer avec Apple** et regardez la fenêtre d'Apple s'ouvrir, sans rien de coupé. Fermez-la **sans confirmer**, par la croix ou « Annuler » ▲. Si vous avez confirmé par erreur : ne touchez pas « Tout effacer », et écrivez-nous les mots de l'écran. Touchez ensuite **Continuer avec Google**, avec le même compte Gmail. Puis Deviner et Répondre. Regardez aussi : rien n'est coupé à l'écran ; le clavier ne cache pas la case du pseudo.
4. Puis **Moi** › **⚙ Réglages**, sur l'iPad. Ne touchez pas « Quitter » : ici, vous effacez le compte sans quitter le cercle. Avant « Tout effacer », lisez trois lignes : **« Pseudo » montre le pseudo de la vidéo, « Connexion » dit Google, et la ligne des cercles dit Cercle de démonstration, rien d'autre.** Sinon, ne touchez à rien, et écrivez-nous. Alors seulement, touchez **Tout effacer**. L'écran « Tout effacer ? » s'ouvre. Ici, il parle de « tes cercles » : c'est normal, ce compte a encore le sien. **Il ne doit jamais parler d'Apple.** S'il en parle, touchez **Annuler**, et écrivez-nous. Sinon, touchez **Tout effacer**.
5. Écrivez-nous une ligne : « iPad : essayé. », et ce qui a coincé. Pas de capture d'Elenchos.

Sans iPad, sautez cette étape, et écrivez-nous « iPad : pas essayé. »

### 3.7 Revenir dans votre compte (3 min, 0 €)
1. Sur votre iPhone : Elenchos › **J'ai déjà un compte** › **Se connecter avec Apple**, puis Face ID ou votre code. Ne touchez pas « Créer mon cercle » : il ouvrirait un second compte. Si « Se connecter avec Apple » ne vous rend pas votre cercle, ne touchez à rien d'autre et écrivez-nous les mots de l'écran : votre compte n'est pas effacé.
2. Vous retrouvez votre cercle et vos réponses, avec votre père s'il est déjà entré.
3. **Moi** › **⚙ Réglages** : « Connexion » doit dire Apple, la ligne des cercles doit montrer votre cercle, et « Recevoir le message de 18h » doit être allumé. S'il est éteint, touchez-le.
4. Répondez au texte du jour, s'il vous attend. Coupez « Ne pas déranger ».

### 3.8 Les vidéos sur votre PC (10 min, 0 €) ▲
1. Branchez l'iPhone au PC avec son câble. Sur l'iPhone, touchez **« Faire confiance »** si la question vient, et tapez votre code ▲.
2. Sur le PC, ouvrez l'application **Photos** de Windows › **Importer** › depuis l'appareil connecté ▲. Choisissez les vidéos de 3.3, 3.4 et 3.5, rien d'autre : quatre en tout. Si vous avez repris un geste, prenez celles du dernier essai.
3. Notez le dossier où Windows les range ▲ : vous les joindrez en 4.5 i, si la page le permet.

Ces vidéos ne vont qu'à Apple. Ne nous les envoyez pas.

---

## 4. La fiche dans App Store Connect (environ 1 heure, 0 €)

Ouvrez `https://appstoreconnect.apple.com` › **Apps** › **Elenchos**, onglet **« Distribution »** (Distribution, autrefois « App Store ») ▲. La colonne de gauche liste les pages : on les fait dans cet ordre. À la fin de chaque page, **« Enregistrer »** (Save) ▲, en haut à droite, puis une capture pour l'équipe.

Les pages 4.1 à 4.3 ne dépendent ni des captures, ni du lien, ni des vidéos : vous pouvez les remplir avant le jour de l'envoi. La 4.4 aussi : la connexion par e-mail vient après la sortie, c'est votre réponse du 26 décembre. Apple garde ce qui est enregistré ▲.

### 4.1 « Informations sur l'app » (App Information) (15 min, 0 €)

| Champ | Ce que vous mettez |
|---|---|
| **« Nom »** (Name) | Déjà `Elenchos`. N'y touchez pas. S'il dit autre chose, gardez-le et dites-le-nous. |
| **« Sous-titre »** (Subtitle) ▲ | `Devine l’avis de tes proches` (28 signes, apostrophe comprise) |
| **« Langue principale »** (Primary Language) ▲ | Déjà Français (France). N'y touchez pas. |
| **« Catégorie »** (Category) ▲ | Principale : **« Jeux »** (Games). Sous-catégories : **« Questions-réponses »** (Trivia) ▲ et **« Jeux de société »** (Board) ▲. Rien d'autre. *Choix de l'équipe, que vous avez validé le 22 décembre.* |
| **« Droits relatifs au contenu »** (Content Rights) ▲ | À « Votre app contient-elle, affiche-t-elle ou donne-t-elle accès à du contenu tiers ? » (Does your app contain, show, or access third-party content?) ▲ : **« Oui »** (Yes), puis **« J'ai les droits nécessaires »** (I have the necessary rights) ▲. Les textes et les votes sont des données publiques de l'Assemblée (`juridique.md`, 4.5). |
| **« Contrat de licence »** (License Agreement) ▲ | Laissez le contrat standard d'Apple. |
| **« Identifiant Apple »** (Apple ID) ▲ | Une suite de chiffres, **à lire, pas à taper**. Ce n'est pas votre identifiant de connexion. Ne nous l'envoyez pas maintenant : l'équipe vous le demandera le jour de la sortie (6.2). Il donne l'adresse d'Elenchos sur l'App Store, qui servira en 6.2. |
| **Bundle ID** et **SKU** | N'y touchez pas : ils sont fixés depuis la création de la fiche. |

**Le classement par âge : « Classification par âge » (Age Rating) ▲**, bouton **« Modifier »** (Edit) ou **« Configurer »** (Set Up) ▲. Un questionnaire, rubrique par rubrique (`juridique.md`, 4.2). Apple ne publie pas les mots exacts des réponses : ce sont sans doute **« Aucun »** (None), **« Peu fréquent »** (Infrequent), **« Fréquent »** (Frequent), ou **« Oui »** / **« Non »** ▲.

| Rubrique | Question | Réponse |
|---|---|---|
| « Contrôles intégrés » (In-App Controls) ▲ | « Contrôle parental » (Parental Controls) ▲ | Non |
| | « Vérification de l'âge » (Age Assurance) ▲ | Non |
| « Fonctionnalités » (Capabilities) ▲ | « Accès Web illimité » (Unrestricted Web Access) ▲ | Non |
| | « Contenu généré par les utilisateurs » (User-Generated Content) ▲ | **Oui** |
| | « Réseaux sociaux » (Social Media) ▲ | Non |
| | « Messagerie et chat » (Messaging and Chat) ▲ | Non |
| | « Partage de la position » (Shared Location) ▲ | Non |
| | « Publicité » (Advertising) ▲ | Non |
| « Thèmes pour adultes » (Mature Themes) ▲ | « Grossièretés ou humour cru » (Profanity or Crude Humor) ▲ | Aucun |
| | « Thèmes d'horreur ou de peur » (Horror/Fear Themes) ▲ | Aucun |
| | « Alcool, tabac ou drogues, usage ou références » (Alcohol, Tobacco, or Drug Use or References) ▲ | **Peu fréquent** |
| | « Rencontres et relations amoureuses » (Dating and Relationships) ▲ | Aucun |
| « Médical ou bien-être » (Medical or Wellness) ▲ | « Informations médicales ou sur des traitements » (Medical or Treatment Information) ▲ | **Peu fréquent** |
| | « Sujets de santé ou de bien-être » (Health or Wellness Topics) ▲ | **Peu fréquent** |
| « Sexualité ou nudité » (Sexuality or Nudity) ▲ | toutes les questions | Aucun |
| « Violence » (Violence) ▲ | toutes les questions | Aucun |
| « Activités liées au hasard » (Chance-Based Activities) ▲ | jeux d'argent, jeux d'argent simulés, concours, coffres à butin (Gambling, Simulated Gambling, Contests, Loot Boxes) ▲ | Aucun, ou Non |

Pourquoi ces « Oui » et ces « Peu fréquent » : les pseudos et les noms de cercle, écrits par les joueurs, sont vus par d'autres ; de vrais textes de loi peuvent parler de tabac, d'alcool, de santé ou de fin de vie (`juridique.md`, 4.2).

**Le résultat.** Apple calcule **13+**. Puis, dans **« Catégories d'âge et dérogation »** (Age Categories and Override) ▲ :
- choisissez **« Remplacer par une classification plus élevée »** (Override to Higher Age Rating) ▲, puis **16+**. Le jeu se joue dès 15 ans, et 16+ est le premier âge d'Apple qui ne descend pas sous 15 ans ;
- **« Conçue pour les enfants »** (Made for Kids) ▲ : non.

Envoyez-nous une capture où l'on voit « 16+ ».

### 4.2 Votre statut auprès d'Apple dans l'Union européenne (3 min, 0 €)
Apple demande à chaque développeur s'il est « commerçant » au sens de la loi européenne sur les services numériques (le DSA). Vous avez répondu : non, vous publiez Elenchos en dehors de votre métier, sans en tirer de revenu. Sans cette réponse, Apple ne distribue pas l'application dans l'Union, donc pas en France (fiche technique, de mémoire).
1. App Store Connect, menu **« Business »** (Business) ▲, le même qu'en 1.1 du premier pas-à-pas, rubrique **« Digital Services Act »** ▲ (peut-être « Loi sur les services numériques »).
2. Choisissez **« Ceci n'est pas un compte de commerçant »** (This is not a trader account) ▲, puis validez. Ni votre adresse ni votre téléphone ne sont publiés.
3. Si l'écran montre que « commerçant » a déjà été répondu, ou s'il vous demande une adresse ou un téléphone : arrêtez-vous, envoyez-nous une capture.

### 4.3 « Tarifs et disponibilité » (Pricing and Availability) ▲ (5 min, 0 €)

| Champ | Ce que vous mettez |
|---|---|
| **« Prix »** (Price) ▲ | **0,00 €, « Gratuit »** (Free) ▲. Aucun achat, aucune publicité. |
| **« Disponibilité de l'app »** (App Availability) ▲, les pays | **La France seulement**, pour la 1.0. « Qui, durée, droits » dit : « Dès 15 ans, tu peux donner ton accord sans tes parents », ce qui n'est vrai qu'en droit français. *Choix de l'équipe, que vous avez validé le 22 décembre.* |
| **« Précommande »** (Pre-Order) ▲ | Non. |
| **« Apps pour iPhone et iPad sur les Mac avec puce Apple »** (iPhone and iPad Apps on Apple Silicon Macs) ▲ | **Décochez.** Sur un Mac, Elenchos ne montre que l'écran « Elenchos se joue sur iPhone ». |
| **« Apple Vision Pro »** (Apple Vision Pro Availability) ▲ | **Décochez.** Rien n'y a jamais été essayé. |

L'iPad, lui, reste coché d'office : le jeu s'y joue comme sur l'iPhone. Il n'y a rien à faire pour lui.

### 4.4 « Confidentialité de l'app » (App Privacy) (15 min, 0 €)
> **La connexion par e-mail vient après la sortie** : c'est votre réponse du 26 décembre. Cochez donc les cinq types ci-dessous, et eux seuls.

Cette page dit aux joueurs ce que le jeu garde. Les réponses sont celles de `juridique.md`, 4.1, la référence.

1. **« URL de la politique de confidentialité »** (Privacy Policy URL) ▲ : la page vérifiée en 1.4.
   ```
   https://elenchos.osc-fr1.scalingo.io/confidentialite
   ```
   (avec le nom de votre application Scalingo, s'il est autre). **« URL des choix de confidentialité »** (Privacy Choices URL) ▲ : vide.
2. **« Commencer »** (Get Started) ▲. À « Collectez-vous, vous ou vos partenaires tiers, des données à partir de cette app ? » (Do you or your third-party partners collect data from this app?) ▲ : **« Oui »** (Yes).
3. Cochez **exactement ces cinq types, rien d'autre** :
   - **« Informations sensibles »** (Sensitive Info) : la position et la raison de chaque réponse, des opinions politiques ;
   - **« Contenu utilisateur » › « Contenu de jeu »** (User Content › Gameplay Content) ▲ : devinettes, points, titres, nom du cercle, défi d'entrée ;
   - **« Identifiants » › « Identifiant utilisateur »** (Identifiers › User ID) ▲ : pseudo, identifiant tiré au hasard, empreinte de l'identifiant Apple ou Google ;
   - **« Identifiants » › « Identifiant de l'appareil »** (Identifiers › Device ID) ▲ : le jeton d'Apple pour le message de 18h ;
   - **« Données d'utilisation » › « Interaction avec le produit »** (Usage Data › Product Interaction) ▲ : « déjà vu », manche validée, message reçu, etc.

   Ne cochez ni adresse e-mail (la connexion par e-mail est éteinte), ni diagnostics, ni localisation, ni contacts, ni aucun autre type.
4. Pour chacun des cinq, **« Configurer »** (Set Up) ▲, puis trois questions :

| Type | Finalités à cocher ▲ | « Liées à l'identité de l'utilisateur ? » (Linked to the user) ▲ | « Utilisées pour le suivi ? » (Used for tracking) ▲ |
|---|---|---|---|
| Informations sensibles | **« Fonctionnalité de l'app »** (App Functionality) | Oui | Non |
| Contenu de jeu | Fonctionnalité de l'app | Oui | Non |
| Identifiant utilisateur | Fonctionnalité de l'app | Oui | Non |
| Identifiant de l'appareil | Fonctionnalité de l'app | Oui | Non |
| Interaction avec le produit | Fonctionnalité de l'app **et « Analyses »** (Analytics) ▲ | Oui | Non |

5. **« Publier »** (Publish) ▲, en haut à droite. Sans ce geste, les réponses restent un brouillon ▲.

**Ce que vous devez voir ensuite**, en résumé (`juridique.md`, 4.1) : « Données liées à vous : Informations sensibles, Contenu utilisateur, Identifiants, Données d'utilisation. Données utilisées pour vous suivre : aucune. » C'est exact, et c'est le prix honnête d'un jeu sur les opinions. La carte d'accord et la promesse « jamais vendues » font le contrepoids.

Si Apple pose une question sur l'adresse internet des joueurs : le jeu ne la garde pas, et elle n'est pas déclarée (`juridique.md`, 4.1). Écrivez-nous avant de répondre.

### 4.5 La page de la version 1.0 (25 min, le soir du jour de l'envoi, 0 €)
Dans la colonne de gauche, **« 1.0 Préparer la soumission »** (1.0 Prepare for Submission) ▲. De haut en bas :

**a. Les captures.** **« Aperçus et captures d'écran »** (App Previews and Screenshots) ▲, emplacement iPhone **6,9 pouces** (6.9" Display) ▲ : glissez les quatre images de 1.2, **dans l'ordre de leur numéro, de 1 à 4**. Si Apple refuse leur taille, il le dit tout de suite : une capture à l'équipe. Aucune capture d'iPad, aucun aperçu vidéo sur la fiche (fiche technique, partie 4) : la vidéo de la partie 3 va au relecteur seul (i). Si la page exige des images d'iPad, arrêtez-vous.

**b. « Texte promotionnel »** (Promotional Text) ▲ :
```text
Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. Chaque jour, une vraie proposition politique. Révélation à 18h.
```

**c. « Description »** (Description), tout le bloc, lignes vides comprises. C'est celle du jeu complet, copiée de la fiche : collez-la telle quelle.

```text
Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça.

Chaque jour, une vraie proposition politique, résumée en trois lignes. Son auteur est masqué.

• Tu donnes ton avis, de « Très défavorable » à « Très favorable », et la raison qui a le plus pesé pour toi.
• Le lendemain, tu devines qui, dans ton cercle, a donné chaque réponse.
• À 18h (heure de Paris), tout le cercle découvre qui avait dit quoi, le vrai vote des élus et l’auteur de la proposition.
• Le dimanche, le cercle reçoit les titres de la semaine : Le Devin, qui a le mieux deviné ; Le Mystère, qui a le plus surpris ; Le Fidèle, qui a répondu à chaque texte.
• Peu à peu, tes réponses dessinent ton portrait : où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté. Seul ton cercle le voit, sans aucun chiffre.

ENTRE PROCHES
Un cercle, c’est ta famille ou tes amis, de 3 à 10 personnes. Pour le créer, tu réponds à 3 textes, puis tu invites tes proches par un lien. Chacun commence par un défi : deviner tes 3 réponses. Tu peux jouer dans trois cercles au plus.

TES RÉPONSES RESTENT ENTRE VOUS
Seuls ton cercle et les proches que tu invites voient tes réponses. Elles ne sont jamais vendues, ni confiées à une IA. Pas de publicité. Tu peux tout effacer, quand tu veux, depuis le jeu.

BON À SAVOIR
Les propositions et leurs votes viennent des données publiques de l’Assemblée nationale. Les résumés et les raisons sont rédigés avec une IA, d’après le texte et les débats. Elenchos n’est pas lié à l’Assemblée nationale. Le jeu est gratuit, et fait pour l’iPhone.
```

**d. « Mots-clés »** (Keywords) ▲, tel quel, sans aucune espace :
```text
jeu,quotidien,famille,amis,cercle,loi,assemblée,nationale,parlement,débat,quiz,devinette,défi
```

**e. Les deux adresses.**
- **« URL d'assistance »** (Support URL) ▲ : la même adresse qu'en 4.4, `https://elenchos.osc-fr1.scalingo.io/confidentialite`. Apple veut une page qui donne un moyen de contact ; celle-ci en donne un (`juridique.md`, 4.5).
- **« URL marketing »** (Marketing URL) ▲ : vide.

**f. « Version »** : `1.0`. **« Copyright »** : `2026`, suivi de vos prénom et nom tels que sur votre compte développeur, sans le signe ©.

**g. « Build »** ▲ : bouton **+** ou **« Ajouter un build »** (Add Build) ▲, puis choisissez **`1.0 (N)`**, le numéro noté en 1.3.
- Normalement, Apple ne pose aucune question sur le chiffrement : l'application dit déjà qu'elle n'utilise que celui d'Apple.
- Si la question vient quand même, **« Conformité à l'exportation »** (Export Compliance) ▲ : répondez **« Aucun des algorithmes mentionnés ci-dessus »** (None of the algorithms mentioned above) ▲ (`juridique.md`, 4.4).

**h. « Game Center »** : laissez décoché.

**i. « Informations pour la vérification de l'app »** (App Review Information) ▲.
- **« Connexion requise »** (Sign-in required) ▲ : **décochez**. Il n'y a pas de compte de démonstration à donner : le relecteur crée le sien avec Apple, et les notes l'expliquent (fiche technique, partie 4).
- **« Coordonnées »** (Contact Information) ▲ : vos prénom et nom ; votre téléphone, avec l'indicatif +33 ▲ ; en e-mail, votre adresse de contact (celle de `RESPONSABLE_CONTACT`). Seul Apple les voit.
- **« Notes »** (Notes) : faites d'abord « Pièce jointe », plus bas, et dites-nous si la vidéo de 3.5 est jointe. L'équipe vous envoie alors le bloc, en anglais, pour le relecteur : collez-le. Le texte ci-dessous est la référence, pas ce que vous collez. Puis, dans le bloc collé, remplacez vous-même :
  - `{REVIEW_LINK}` → le lien de 2.3, copié dans votre e-mail ;
  - `{contact}`, une fois, à la dernière ligne → votre adresse de contact (celle de `RESPONSABLE_CONTACT`).

> **Ces notes sont celles du jeu complet, texte A.** Il suppose qu'une réparation de l'équipe est en ligne : celle du relecteur qui quitte le cercle de démonstration. Elle l'est depuis le 27 décembre. Le message de 1.9 ne nomme pas la version.
>
> **Il vaut sans la connexion par e-mail et sans la raison écrite par le joueur.** Si l'une des deux entre dans cette version, les notes sont à reprendre : l'équipe vous donne alors un autre texte, relu.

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

  **Cinq phrases qui dépendent du jour de l'envoi** (`juridique.md`, partie 5). Pour les quatre premières, l'équipe vous dit, dans son message de 1.9, si l'une est retirée. La cinquième dépend de la page :
  - **« on iPad it runs in iPhone compatibility mode »**, dans le premier paragraphe : elle ne reste que si vous avez essayé un iPad (3.6).
  - **« Open in Elenchos »**, dans le point 1, est de mémoire ▲ : c'est le geste essayé en 3.3. Si le lien s'est ouvert d'un toucher bref, cette phrase est retirée.
  - **« (Google is also offered) »**, dans le point 3 : ces mots ne se retirent que si vous avez choisi, par QCM, de sortir avec Apple seul (1.6) ; ils partent alors avec l'espace d'avant.
  - **« Moi › Réglages › Signaler un problème »**, dans « User-written content » : ce chemin est celui du premier pas-à-pas, 5.3, geste 7 ; n'y touchez pas.
  - **« An attached video shows steps 6 and 7, with a Google account. »**, dans le point 7 : elle ne reste que si la vidéo de 3.5, « Quitter » puis « Tout effacer », est jointe (« Pièce jointe », plus bas). Sinon, elle est retirée : dites-nous, avant de coller les notes, si cette vidéo est jointe.

  C'est l'équipe qui fait ces retraits dans le bloc qu'elle vous envoie. Vous n'avez rien à couper vous-même.

  Le champ accepte 4 000 octets, d'après l'aide d'Apple : un octet par lettre simple, deux ou trois pour quelques signes, comme « é » ou « › ». Le texte A en fait un peu plus de 3 900 une fois le lien et l'adresse posés, moins après un retrait. Avant d'enregistrer, vérifiez qu'il ne reste aucune accolade `{` dans le champ. Si Apple dit que le texte est trop long, n'en coupez rien : écrivez-nous.
- **« Pièce jointe »** (Attachment) ▲ : les quatre vidéos de 3.8, dans l'ordre : les deux du parcours, la révélation, puis « Quitter » et « Tout effacer ». Si Apple n'en accepte qu'une partie, ou refuse leur poids ▲ : joignez d'abord les deux du parcours, puis « Quitter » et « Tout effacer ». Si la vidéo « Quitter » et « Tout effacer » n'a pas pu être jointe, écrivez-le-nous avant de coller les notes : le bloc que l'équipe vous envoie n'aura pas la phrase « An attached video… ». Puis enregistrez.
  **Ce champ n'est pas dans l'aide d'Apple** que l'équipe a lue le 25 décembre : il est décrit de mémoire. S'il n'est pas sur la page, ne joignez rien, et écrivez-le-nous avant de coller les notes : le bloc que l'équipe vous envoie n'aura pas la phrase « An attached video… ». Puis enregistrez.

**j. « Publication de la version »** (Version Release) ▲ : **« Publier manuellement cette version »** (Manually release this version) ▲. Une fois acceptée, la version attendra votre geste (6.1).

**k. Ce que vous laissez vide.** Les étiquettes d'accessibilité (Accessibility Nutrition Labels) ▲, si la page les propose : vides pour la 1.0 (fiche technique). **« Nouveautés de cette version »** (What's New in This Version) ▲ : en général absent pour une première version. S'il est demandé :
```text
Première version d’Elenchos : crée ton cercle, invite tes proches, et rendez-vous chaque jour à 18h pour la révélation.
```

**« Enregistrer »** (Save) ▲, puis, pour l'équipe, des captures de la page, de haut en bas, sauf le bloc « Informations pour la vérification de l'app », qui montre le lien du relecteur et votre téléphone. Pour ce bloc, écrivez-nous seulement « La page est remplie. »

### 4.6 Le dernier coup d'œil (5 min, 0 €)
- [ ] 4.1 : 16+ ; « Jeux », avec « Questions-réponses » et « Jeux de société » ; contenu tiers « Oui ».
- [ ] 4.2 : « Ceci n'est pas un compte de commerçant ».
- [ ] 4.3 : gratuit ; la France seulement ; Mac et Apple Vision Pro décochés.
- [ ] 4.4 : cinq types ; aucun suivi ; réponses publiées.
- [ ] 4.5 : quatre captures, dans l'ordre ; build `1.0 (N)` de 1.3 ; les notes, collées en un bloc, aucune `{` ; « Connexion requise » décochée ; les vidéos jointes que l'équipe vous a indiquées ; publication manuelle.
- [ ] Google est réglé (1.6), ou vous avez choisi par QCM de sortir avec Apple seul.
- [ ] Votre « allez-y » d'aujourd'hui est écrit (1.9).

---

## 5. L'envoi à Apple, puis l'attente

### 5.1 Envoyer (2 min, 0 €)
1. En haut de la page de la version : **« Ajouter pour vérification »** (Add for Review) ▲.
2. Un panneau s'ouvre ▲ : **« Soumettre à App Review »** (Submit to App Review) ▲.
3. Si Apple affiche à la place une liste d'éléments manquants : une capture à l'équipe, rien d'autre.
4. Le statut passe à « En attente de vérification » (Waiting for Review) ▲. Écrivez-nous :
   > Envoyé à Apple à [heure].

### 5.2 Ce qui se passe ensuite (rien à faire)
Apple vous écrit à l'adresse de votre compte développeur à chaque changement de statut ▲.

| Statut ▲ | Ce que ça veut dire |
|---|---|
| « En attente de vérification » (Waiting for Review) | Elenchos attend son tour. |
| « En cours de vérification » (In Review) | Un relecteur joue. |
| « En attente de publication par le développeur » (Pending Developer Release) | **Accepté.** La version attend votre geste (partie 6). |
| « Refusée » (Rejected), ou « Métadonnées refusées » (Metadata Rejected) | Voir 5.4. |

- **Le délai** : en général un à trois jours entre l'envoi et la réponse (de mémoire, non vérifié). **Apple ne garantit aucun délai.** Une première version reçoit souvent une demande de correction.
- **Les fêtes peuvent allonger la relecture** : Apple n'a rien annoncé cette année. Estimation de l'équipe au 28 décembre, pour un envoi le mardi 29 : sur l'App Store au plus tôt le jeudi 31 décembre, plus probablement entre le 1er et le 5 janvier si Apple accepte du premier coup, plus tard sinon. Apple ne s'engage sur aucune de ces dates.
- **Un e-mail « Apple » qui vous demande d'agir** : ne cliquez pas sur ses liens. Ouvrez App Store Connect à la main ; le message d'Apple y est, sur la page d'Elenchos ▲.

### 5.3 Pendant la relecture
Apple joue sur le vrai serveur. S'il ne répond pas, la relecture échoue (fiche technique, partie 5). Jusqu'à la réponse d'Apple :
- ne changez aucun réglage chez Scalingo et ne redémarrez pas le serveur sans nous en parler ;
- n'effacez pas les comptes des relecteurs (6.3) ;
- jouez comme d'habitude : le relecteur est dans un cercle de démonstration, il ne voit jamais le vôtre.

Seule exception : une fuite, ou un soupçon de fuite, des données des joueurs se traite à toute heure, même pendant la relecture (page « si les données fuient », qui vous a été remise le 23 décembre ; vous avez validé cette exception le même jour).

Le relecteur ne voit la révélation qu'après 18h, heure de Paris, soit 9h du matin en Californie en hiver. Les notes le lui disent, et la vidéo la lui montre.

### 5.4 Si Apple refuse ou pose une question
C'est courant pour une première version, et rien n'est perdu.
1. Ouvrez le message d'Apple dans App Store Connect.
2. Faites une capture du message entier, et envoyez-la-nous.
3. **Ne répondez pas vous-même.** Ne touchez ni **« Répondre »** (Reply) ▲, ni **« Soumettre à nouveau »** (Resubmit) ▲, ni **« Retirer de la vérification »** (Remove from Review) ▲. Une réponse à Apple engage votre nom : l'équipe prépare la réponse ou la correction, la fait relire, et vous l'écrit, prête à coller.
4. Si Apple refuse parce qu'un particulier publie une application qui garde des opinions politiques (règle 5.1.1 (ix)) : la question de la structure vous reviendra, avec son coût. Rien à décider seul, ni tout de suite.

Une version corrigée repart chez Apple avec un nouvel « allez-y » de votre part (1.9).

---

## 6. Après l'accord d'Apple (20 minutes, un matin de semaine)

**Quand** : le statut dit « En attente de publication par le développeur » (Pending Developer Release) ▲.

**Les règles de mise en ligne reviennent dès la sortie** : plus rien chez Scalingo de 15h à 19h ni le dimanche, et votre feu vert écrit la veille pour une mise en ligne. Faites donc la partie 6 un matin de semaine. L'équipe, de son côté, remet ces règles dans ses outils : rien à faire pour vous.

### 6.1 Publier : le lancement discret (2 min, 0 €)
1. Attendez que l'équipe vous écrive « vous pouvez publier » : elle vérifie d'abord que le serveur répond. Jamais vers 18h (fiche technique).
2. Page de la version : **« Publier cette version »** (Release This Version) ▲.
3. Elenchos apparaît sur l'App Store dans les heures qui suivent, parfois jusqu'à 24 heures (de mémoire ▲). Écrivez-nous l'heure de votre geste.
4. **Vos proches sur iPhone** : leur invitation part après 6.2 (voir la fin de 6.2).

**Le lancement discret, jusqu'au second tour de la présidentielle (25 avril 2027)** :
- du bouche-à-oreille entre proches : vous envoyez Elenchos à ceux que vous voulez voir jouer ;
- aucune publicité payante ;
- aucune prise de parole qui relie le jeu à la campagne, et jamais les mots « sondage », « intention de vote » ni « présidentielle » (`juridique.md`, partie 6).

Un journaliste, un message public, une demande sur un réseau social : écrivez-nous d'abord.

### 6.2 La ligne `LIEN_APP_STORE` chez Scalingo (10 min, 0 €)
Avec elle, la page d'invitation montre un bouton « Installer Elenchos » qui mène à l'App Store. Sans elle, la page dit encore qu'Elenchos « arrive bientôt » : c'est faux dès la sortie. Chercher Elenchos dans l'App Store marche quand même, mal sur iPad.

**Quand** : dès qu'Elenchos est visible sur l'App Store (6.1), avant 15h, et pas un dimanche. Sinon, le matin de semaine suivant.
1. L'équipe vous écrit la ligne, faite du numéro lu en 4.1, que vous lui envoyez ce jour-là. Elle a cette forme, le numéro collé juste après `id`, sans espace :
   ```
   LIEN_APP_STORE=https://apps.apple.com/app/id…le numéro de 4.1
   ```
2. Scalingo, application `elenchos`, onglet **Environment** : ajoutez la ligne (le nom avant le « = », la valeur après). Enregistrez.
3. Redémarrez l'application : bouton **Restart** ▲, comme en 5.2 du premier pas-à-pas. Le serveur ne lit ses réglages qu'en démarrant.
4. Deux minutes plus tard, onglet **Logs** ▲ : la dernière ligne qui contient « demarrage » doit contenir **« pret »**. Une ligne « reglages incomplets » ne doit plus nommer `LIEN_APP_STORE` (les noms `GOOGLE_` n'y sont plus, sauf si vous avez choisi par QCM de sortir avec Apple seul). Ne sautez pas ce geste : une faute dans la ligne remet, sans rien dire, la page « arrive bientôt ».
5. Écrivez-nous :
   > LIEN_APP_STORE posé, « pret » dans les Logs.

Si `LIEN_APP_STORE` est encore nommé, ou si le serveur ne démarre pas : copiez-nous seulement les noms en majuscules de la ligne, et suivez la partie 6 du premier pas-à-pas.

6. **Vos proches sur iPhone** : une fois 6.2 faite (le bouton de la page en dépend), envoyez à chacun son invitation. Il installe Elenchos depuis l'App Store par le bouton de la page, puis touche de nouveau son invitation. Votre proche déjà invité en reçoit une nouvelle s'il le faut : nous vous le dirons.

### 6.3 Effacer les comptes des relecteurs (5 min ; 0 € pendant l'essai gratuit, moins d'un centime après)
> **La réparation est en ligne depuis le 27 décembre** : un relecteur qui a quitté le cercle de démonstration est effacé lui aussi.

Ils partiraient seuls sous 30 jours ; autant le faire tout de suite.
1. Rouvrez PowerShell dans le dossier de l'outil (2.1, geste 3), et connectez-vous (2.2).
2. Vous avez accepté ce prix (1.8). Tapez la ligne suivante, guillemets compris, puis Entrée (même remarque qu'en 2.3 si votre application ne s'appelle pas `elenchos`) :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-relecture.ts --effacer"
   ```
   Cela efface les comptes des relecteurs et leurs cercles inventés. Rien d'autre n'est touché.
3. **Ne tapez pas `--retirer` pour l'instant.** Cette commande retire le lien lui-même. Or chaque version suivante, une correction ou la 1.0.1 par exemple, repasse chez Apple, qui se resservira du lien tant qu'il vaut, 30 jours. L'équipe vous dira quand le retirer ; vous supprimerez alors l'e-mail de 2.3.
4. Tapez `.\scalingo.exe logout`, puis fermez la fenêtre.

---

## Ce que vous ne faites jamais
- Nous envoyer une capture d'Elenchos qui montre une réponse, la vôtre ou celle d'un proche : cette conversation est tenue par une IA, et le jeu promet qu'aucune réponse ne va à une IA. Les vidéos de la partie 3 non plus.
- Répondre à Apple, renvoyer la version ou la retirer de la vérification sans l'équipe (5.4).
- Toucher le bouton d'envoi sans votre « allez-y » écrit du jour (1.9).
- Envoyer une capture qui montre une clé, un mot de passe, un code, un QR code, l'onglet **Environment** de Scalingo, l'onglet **Logs** de Scalingo ou le lien du relecteur.
- Changer un réglage ou redémarrer le serveur pendant la relecture d'Apple (5.3), puis, une fois Elenchos sur l'App Store, de 15h à 19h ou le dimanche. Seule exception : une fuite, ou un soupçon de fuite, des données des joueurs se traite à toute heure (page « si les données fuient », qui vous a été remise le 23 décembre ; vous avez validé cette exception le même jour).
- Cocher le Mac ou l'Apple Vision Pro (4.3).
- Taper `--retirer` sans l'équipe (6.3).
- Toucher **Stop free trial** chez Scalingo : il lance la facturation tout de suite (premier pas-à-pas, partie 3).

---

**Ce qui n'a jamais été essayé** : les gestes sous Windows, les mots des écrans d'Apple, la pièce jointe. Au moindre écart, arrêtez-vous et écrivez-nous.

---

## Historique des relectures

*Pour l'équipe.*

*Corrigé le 23 décembre vers 16h : la révélation d'un jour porte sur le texte de la veille (`jeu/CONTRAT.md`, partie 3).*

*21 décembre 2026. UX. Pour le jour où vous envoyez Elenchos à Apple, après deux révélations de 18h (D-075). Les valeurs à taper sont copiées de `docs/etape-6/sortie/juridique.md` (« Pour vous », parties 4 et 5), `docs/etape-6/sortie/fiche-app-store-textes.md`, `docs/etape-6/sortie/fiche-app-store-technique.md` et `docs/etape-6/rapports/sortie-integration-serveur.md` (partie 4). Là où ces documents se contredisaient, ce guide suit la vérification finale du 21 décembre (`docs/etape-6/rapports/sortie-verification-finale.md`, corrections 5 à 10). Cohérence : relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), corrections appliquées. Vérificateur : 22 décembre 2026, OK avec corrections, appliquées ; corrections relues le même jour par Cohérence et par le Vérificateur (`rapports/app-store-delta-coherence-d071.md`, `rapports/app-store-delta-verification-d071.md`), retouches appliquées. Restent à régler par l'équipe avant le jour de l'envoi : `rapports/pas-a-pas-app-store-points-a-confirmer.md`, points 1, 2 et 5. Réaligné le 23 décembre 2026 sur D-098 (vos proches sur iPhone à la sortie, sans TestFlight) : l'encadré de la partie 3, 6.1 geste 4, 6.2 en tête et geste 4 ; les renvois au brouillon 5.6 sont retirés ; le prix des commandes Scalingo, accepté (« Ce que ça coûte », 1.8, titres de 2, 2.3 et 6.3, 2.3 geste 6, 6.3 geste 2). Réalignement relu par Cohérence et par le Vérificateur le 23 décembre. 6.2 décrit la page d'invitation telle qu'elle sera après la mise en ligne du 24 ; le 23 décembre, `main` dit encore « Cherche « Elenchos » dans l'App Store… ». À revérifier avant le 26. Réaligné le 23 décembre 2026 au soir : la vidéo se filme avec un compte de passage, créé avec Google, sans effacer votre compte (décidé par l'équipe sur votre accord par défaut, D-102 point 1 ; source `rapports/pere-plus-tot-video-sans-effacer.md`). Cela modifie D-098 point 1 pour la vidéo : elle n'est plus due avant la première invitation du père ; elle reste due avant l'envoi à Apple. Une précaution de l'équipe tombe : « Tout effacer » n'est plus essayé face au vrai service d'Apple avant l'envoi. Passages changés : « Ce que ça coûte », le déroulé, « À avoir sous la main », 2.3 (dernier paragraphe), la partie 3, 4.5 i et 4.6. Relu par Cohérence le 23 décembre au soir (`rapports/video-apple-sans-effacer-coherence.md`, compatible avec réserves) ; ses corrections sont appliquées le même soir (en-tête de la partie 3, 3.5 geste 3), avec une phrase sur la première révélation de votre père ; relu par le Vérificateur le 23 décembre au soir (`rapports/guides-sans-effacer-verificateur.md`, OK avec corrections), corrections appliquées : 1.7, l'encadré du danger, 3.3 geste 4, 3.5 geste 2, 3.6 gestes 3 et 4, 3.7 geste 1. Réaligné le même soir sur votre réponse sur les fuites (D-101) : 1.7, 5.3 et la liste « jamais » ; relu par le même Vérificateur.*

*Mis à jour le 25 décembre 2026 au soir pour la nouvelle version de l'application, celle du jeu complet, relu par Cohérence et par le Vérificateur. Passages retouchés, sans décision nouvelle : le déroulé ; « Le jour de l'envoi » ; 1.1, 1.3, 1.4, 1.7 et 1.9 ; l'encadré du danger et celui de votre père (partie 3) ; 3.2 geste 2 ; 3.3 gestes 3 et 9 ; 3.5 geste 1 ; 3.6 geste 4 ; 3.7 geste 3 ; un avertissement en tête des notes (4.5 i) ; l'estimation de 5.2 ; 6.3 geste 3. Ne sont pas encore changés, car ils attendent une décision ou une relecture : la page « Confidentialité de l'app » (4.4, selon la connexion par e-mail), la description (4.5 c), les notes elles-mêmes (4.5 i) et la liste de 4.6. Source : `chemin-app-store.md`, version du 25 décembre. Corrigé le même soir d'après Cohérence (`rapports/chemin-apple-coherence.md`, compatible avec réserves) : l'onglet Logs ajouté aux captures interdites (règle 1, liste « jamais ») ; 4.4 placée après votre réponse sur l'e-mail (déroulé, règle 2, avertissement en tête de 4.4) ; avertissements en tête de 4.5 c et de 6.3 ; 4.6 ; le temps des réglages ajouté au total ; les codes de décision du corps déplacés dans « Renvois », à la fin. Corrigé de nouveau le même soir d'après le Vérificateur (`rapports/chemin-apple-verificateur.md`, OK avec corrections) : la consigne du dimanche (1.3), la tête de la partie 4, 4.4 point 3, le délai de 5.2, et cet historique déplacé ici.*

*Mis à jour le 25 décembre 2026, tard le soir, pour l'essai de la suppression du compte et les notes du jeu complet, d'après les avis d'UX et de Juridique et le rapport de Cohérence, qui prime (`rapports/essai-suppression-iphone-ux.md`, `rapports/essai-suppression-et-notes-juridique.md`, `rapports/essai-suppression-et-notes-coherence.md`), et D-143. Passages changés : le déroulé ; 1.3 ; 3.2 gestes 1 et 2 ; l'encadré du danger ; 3.4 ; 3.5, récrit (« Quitter », puis « Tout effacer » sans cercle, filmés) ; 3.6 gestes 3 et 4 ; 3.8 ; 4.5 i (les notes A, la pièce jointe et son repli) ; 4.6. À relire par le Vérificateur.*

*26 décembre 2026, Juridique, d'après Cohérence (`rapports/fiche-et-boite-contact-coherence.md`, écart 6 a, b, c) : 1.2 dit que les quatre images se refont, sur de vrais textes déjà révélés ; 4.5 c porte la description du jeu complet, mot pour mot celle de la fiche (le portrait, « les titres de la semaine », Le Fidèle « qui a répondu à chaque texte »), et l'avertissement « Ce texte peut changer » part ; 1.9 dit que le message ne donne une description que si elle a changé depuis. Aucun geste ne change. Relu par le Vérificateur (`rapports/fiche-boite-guide-lundi-verificateur.md`).*

*26 décembre 2026, d'après Cohérence (`rapports/captures-finales-coherence.md`, écart 6) et le Vérificateur (`rapports/captures-finales-verificateur.md`, correction 1) : 1.2 dit que les images sont prêtes, et le geste 2 demande trois contrôles au porteur.*

*27 décembre 2026, Back-end, d'après Cohérence (`rapports/annonce-lundi-28-coherence.md`, « Documents encore à aligner ») : la ligne d'en-tête ; le déroulé (1.3, au plus tard avant midi le jour de l'envoi) ; « Le jour de l'envoi » et 1.3 disent que la version jouée puis envoyée est celle qui suit la 25, sans doute `1.0 (26)`, et que la 25 ne part pas chez Apple ; la consigne du jour de son arrivée. Aucun autre geste ne change. À relire par Cohérence et par le Vérificateur.*

*27 décembre 2026, UX, d'après Cohérence (`rapports/preparatifs-envoi-apple-coherence.md`, C1) et le Vérificateur (`rapports/preparatifs-envoi-apple-verificateur.md`, K) : 1.7 dit que le lien de coupure est retenu (D-146 point 2) et qu'il se fabrique lundi matin, avant l'envoi ; la phrase « Votre envoi à Apple ne l'attend pas », écrite avant D-146, est partie. Aucun autre passage ne change. À relire par Cohérence et par le Vérificateur.*

*27 décembre 2026, au soir, UX, d'après Cohérence (`rapports/preparatifs-envoi-apple-corriges-coherence.md`, A8) et le Vérificateur (`rapports/preparatifs-envoi-apple-corriges-verificateur.md`, corrections 13 et 14) : le titre de 1.7 nomme le lien de coupure, et la page n'est plus « faite » : elle revient à jour lundi matin, à relire une fois ; 1.9 ne dit plus « si vous l'avez choisi ». 4.5 b et 4.5 c ne changent pas ce soir : après un non du porteur aux mots sans « l'Assemblée », ou si la version part sans ces mots, ils reprennent leurs mots d'avant avant tout envoi du guide (Cohérence, A2 ; Vérificateur, correction 15).*

*28 décembre 2026, au soir, d'après le relevé de Cohérence (`rapports/chemin-pas-a-pas-28-decembre-coherence.md`, items 20 à 34 et limite 4) : le total en tête ; le déroulé (4.4) ; « Le jour de l'envoi » ; la règle 2 ; 1.3 (la 28, plusieurs versions dans TestFlight, le jour de son arrivée) ; 1.7 ; 1.9 ; 3.3, « En cas de souci » ; 3.6 geste 5 ; 4.1, identifiant Apple, et 6.2 geste 1 ; la tête de la partie 4 ; 4.4 ; 4.5 i (le bloc assemblé par l'équipe, le texte A seul, cinq phrases, les retraits faits par l'équipe, la pièce jointe) ; la fin de 4.5 ; 4.6 ; 5.2 ; 6.3. Le lien et l'adresse restent posés par vous dans le bloc collé : le relevé disait « déjà posés », ce que contredit le morceau 8.4 du plan court (`sortie/morceaux-mardi-29.md`). À relire par Cohérence et par le Vérificateur.*

---

## Renvois

*Pour l'équipe. Les codes de décision qui étaient dans le corps du guide, partie par partie.*

- « Quatre règles », règle 2, et 1.9 (un « allez-y » écrit du jour, un nouveau pour chaque envoi) : D-075 point 2 ; D-102 point 3.
- 1.6 (sortir sans Google) : D-075 point 1, remplacé pour la suite par D-110 point 1.
- 1.7 (le lien de coupure, retenu le 26 décembre, fabriqué avant l'envoi) : D-146 point 2 (« Oui, avant l'envoi ») ; commencé le lundi 28 après-midi, remis au lundi soir après 18h30 ou au mardi 29 au matin : D-188 point 11 ; « Page des fuites relue. » : D-190 points 4 et 6 quater.
- Mise à jour du 28 décembre au soir : la 28, son arrivée et votre réponse avec elle, le jour de l'envoi au plus tôt le mardi 29 : D-188 point 11 ; la version minimale posée seule, l'alerte reportée (1.9, total en tête) : D-189 points 1, 4 et 9 ; `COMPTE_PORTEUR` et les journaux du routeur (1.9) : D-190 points 4 et 6 quater ; la réparation du relecteur en ligne (4.5 i, 6.3) : D-190 point 6 bis ; la phrase de l'iPad : D-190 point 6 ter ; « La page est remplie. » : D-190 point 3 ; le bloc des notes assemblé par l'équipe, « Open in Elenchos » retiré après un toucher bref, l'identifiant Apple le jour de la sortie : D-191 point 2 ; « iPad : essayé. », « iPad : pas essayé. », « TestFlight : » : D-191 point 3 ; le fichier vu lundi (1.9) : D-191 point 6 ; plusieurs versions dans TestFlight, on s'arrête : D-191 point 7 ; les retraits reportés dans les quatre copies : D-191 point 5 ; « Le lien ouvre Safari. », l'envoi qui attend : D-192 point 2 ; le texte A, que le message ne nomme pas : D-192 point 6. La date de 5.2 est une estimation de l'équipe, pas une décision inscrite.
- 4.4, la règle 2 et le déroulé (cinq types, sans attendre une réponse sur l'e-mail) : D-147 points 1 et 2 (la connexion par e-mail après la sortie ; la fiche « App Privacy » garde ses cinq types).
- 3.6 (le jeu n'a jamais tourné sur iPad) : D-077 point 2.
- 4.1 (la catégorie) : D-079 point 1 ; (dès 15 ans) : D-076 point 1.
- 4.2 (pas commerçant) : D-076 point 3.
- 4.3 (gratuit) : D-042 ; (la France seulement) : D-077 point 10 ; (Mac décoché, iPad coché) : D-077 point 2.
- 5.4 (la question de la structure) : D-075.
- 6 (les règles de mise en ligne reviennent à la sortie) : D-075 point 2 ; (le lancement discret) : D-076 point 2.
- Les choix validés le 22 décembre : D-077 et D-079, ratifiés par D-083 point 1.
- 3.5, l'encadré du danger, 3.6 et 4.5 i (l'essai d'avant l'envoi sur l'iPhone, avec Google, sans le retrait chez Apple ; les notes A et B et leurs conditions ; la pièce jointe) : D-143, qui modifie la lettre de D-117 point 4 ; les deux phrases des notes, mot pour mot : D-117 point 4 d ; ce que « Quitter » coûterait à votre compte : D-121 point 1 ; le compte de test laissé de côté : D-111.
- 3.4 et 3.5 (à partir de 18h30) : une prudence de l'équipe ; D-102 point 2 et D-125 visent les gestes sur le serveur, pas ceux d'un joueur.
- Le déroulé, « Le jour de l'envoi » et 1.3 (la version envoyée, celle qui suit la 25 ; l'envoi le soir même si elle est sur l'iPhone avant midi et qu'un soir a déjà été joué avec la 25 ; sinon le lendemain du soir de jeu) : D-163, précisé le 27 décembre (la 25 ne part pas chez Apple ; la règle du jour de l'envoi) ; `chemin-app-store.md`, 3.1 et partie 1, le repli. La règle « la version que vous avez jouée, et aucune autre » (1.3) tient.
