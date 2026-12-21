# Voir le jeu sur votre iPhone dès l'étape 1 : votre pas-à-pas

*État, 21 décembre 2026 au soir : corrigé d'après les relectures finales et la répétition de l'installation. Nouvel ordre : le jour J (la mise en ligne, prévue le mardi 22 décembre), votre « allez-y », puis 5.1 seulement ; les trois clés du serveur (5.2) attendent qu'Elenchos soit dans TestFlight (D-075 : l'App Store visé dans la semaine). Jusqu'à la sortie sur l'App Store, il n'y a plus d'heures interdites ni de feu vert la veille : votre « allez-y » écrit, le jour même, suffit. Plus de `FIN_DU_TEST` ni de `COMPTE_PORTEUR` : vous entrez dans le jeu par « Créer mon cercle ». `PREMIER_JOUR` se relit juste avant 5.2 (3.7), pour que vous répondiez au premier texte dès votre entrée. Première version du 16 octobre 2026, relue par le Vérificateur.*

*UX, avec Back-end. Écrans d'Apple et de GitHub d'après leurs pages d'aide (relevé de Front-end, 16 octobre 2026) ; écrans de Scalingo d'après sa documentation (relue le 16 octobre 2026, deux fois : la seconde pour le redémarrage, règle 3) et le pas-à-pas du test de 18h. Gestes 5.1 à 5.3 rejoués par Back-end au plus près de Scalingo le 21 décembre 2026, sans ses écrans. Ce qui n'a pas pu être vérifié est marqué ▲.*

**En tout : environ 2 h 30 de gestes, en cinq fois, sur quelques jours** (le plan annonçait environ 2 heures ; le détail des gestes ajoute une demi-heure), plus l'attente d'une réponse d'Apple (durée inconnue, 1.9). Ensuite, 2 minutes chaque soir jusqu'à l'envoi à Apple (5.4).

**Ce que ça coûte.** Rien pendant 30 jours. Ensuite, environ 26 € TTC par mois chez Scalingo, l'hébergeur, si vous continuez : la question vous sera posée une semaine avant (D-055, D-063). Tout le reste de ces gestes est gratuit, à une exception déjà engagée : votre compte Apple, qui se renouvelle chaque année pour environ 99 € (1.7). Plus tard, le domaine elenchos.fr, environ 6 à 10 € par an, vous sera présenté avec son prix avant tout achat (D-075, D-063).

**Sommaire et déroulé**

| Quand | Vous faites | Durée |
|---|---|---|
| Jour 1 | 1. Votre compte Apple (sauf 1.11) | 35 min |
| Quand l'équipe vous écrit « le serveur est prêt » | 3. Scalingo, puis 4. Ce que vous nous écrivez | 1 h |
| Le jour J, le matin | Votre « allez-y » écrit (4), puis **5.1 seulement** : la mise en ligne, et une minute sur votre iPhone. Puis vous vous arrêtez. | 20 min |
| Dès qu'Apple a donné son accord (1.9), à tout moment | 1.11, puis 2. GitHub (les secrets qui manquent), puis « Partie 2 faite » (4). L'équipe fabrique ensuite l'application. | 15 min |
| Quand l'équipe vous écrit « Elenchos est dans TestFlight » | Relire `PREMIER_JOUR` (3.7), puis 5.2 et 5.3 d'affilée : les trois clés du serveur, la page publique, Elenchos sur votre iPhone | 35 min |
| Les soirs suivants | 5.4 : le message de 18h est-il arrivé ? | 2 min par soir |

En cas de souci : partie 6.

**Trois règles, pour tout ce qui suit.**
1. **Vous ne nous envoyez jamais un secret** : ni clé, ni mot de passe, ni code, ni capture d'écran qui en montre un (D-048). Vous les tapez vous-même chez Apple, GitHub et Scalingo, et vous les gardez dans votre gestionnaire de mots de passe (l'app Mots de passe de l'iPhone convient).
2. **Ce que vous pouvez nous écrire** se limite à ce que ce guide vous demande : la partie 4, les mots ou les captures que demandent 5.1 à 5.3, les lignes du soir (5.4) et ce que la partie 6 vous demande.
3. **Rien ne se met en ligne sans votre « allez-y » écrit, le jour même** (D-075). Jusqu'à la sortie sur l'App Store, c'est la seule règle : ni heures interdites, ni feu vert la veille (D-075 suspend D-043 et le feu vert de D-054 ; il n'y a pas encore de joueurs dont la révélation de 18h serait à protéger). Une fois le serveur en ligne, un réglage changé chez Scalingo ne compte qu'au démarrage suivant du serveur : après un changement, c'est vous qui redémarrez l'application (5.2). Dès la sortie, les règles d'avant reviennent : rien de 15h à 19h ni le dimanche, et votre feu vert écrit la veille.

**Cinq mots, une fois pour toutes.**
- **Clé** : un fichier, ou une ligne de lettres, qui ouvre un accès, comme un mot de passe.
- **Identifiant (ID)** : un nom fixe comme `io.github.ppcrepin.elenchos`, ou un code de 10 signes qu'Apple affiche (Team ID, Key ID).
- **Réglage** : une ligne `NOM=valeur` rangée chez Scalingo, que le serveur lit en démarrant. Scalingo dit « variable d'environnement ».
- **Fabrication** : le passage qui transforme le code en application installable. Elle tourne sur les machines de GitHub, puis Apple la traite.
- **Mise en ligne** : installer une nouvelle version du serveur chez Scalingo.

> **Écrans de mémoire (▲).** Un ▲ marque un écran ou un menu que nous n'avons pas pu voir : nous le décrivons de mémoire. Si l'écran dit autre chose, suivez l'écran s'il est clair ; sinon, arrêtez-vous et écrivez-nous. Les écrans d'Apple sont nommés ici en anglais ; si votre compte est en français, les mots changent, les places restent ▲.

**À avoir sous la main** : un ordinateur (Mac ou PC) pour les parties 1 à 3 ; votre iPhone, en iOS 15 ou plus récent ; vos accès à Apple et à GitHub ; votre carte bancaire (partie 3).

---

## 1. Votre compte Apple (environ 40 minutes, 0 €)

Deux sites : `https://developer.apple.com/account` (rubrique **Certificates, Identifiers & Profiles**) et `https://appstoreconnect.apple.com`. Tout y est gratuit : votre compte développeur est déjà payé.

### 1.1 Accepter les accords en attente (2 min, 0 €)
Sur App Store Connect, menu **Business** (ou « Accords ») ▲ : si un accord du programme développeur attend, acceptez-le. Sans lui, Apple refuse la fiche de l'application (1.8). L'accord des applications payantes est inutile.

### 1.2 L'identifiant de l'application (5 min, 0 €)
1. developer.apple.com/account › **Certificates, Identifiers & Profiles** › **Identifiers**, bouton **+**.
2. **App IDs**, **Continue** ; type **App**, **Continue**.
3. **Description** : `Elenchos`. **Bundle ID** : **Explicit**, `io.github.ppcrepin.elenchos`.
4. Dans **Capabilities**, cochez **Push Notifications**, **Sign In with Apple** (gardez « Enable as a primary App ID ») et **Associated Domains** (il permet aux liens d'invitation d'ouvrir l'application). Rien d'autre.
5. **Continue**, puis **Register**. Vous voyez « Elenchos » dans la liste.

> **Tapez l'identifiant exactement.** Il ne pourra plus changer une fois la première version envoyée à Apple.

### 1.3 L'identifiant de l'extension (3 min, 0 €)
L'extension est le petit morceau de l'application qui signale l'arrivée du message de 18h. Même chemin, **+**, **App IDs**, **App** :
- **Description** : `Elenchos reception` (sans accent, par prudence : Apple refuse certains caractères) ;
- **Bundle ID** : **Explicit**, `io.github.ppcrepin.elenchos.reception` ;
- **aucune** case cochée ; **Continue**, **Register**.

### 1.4 La clé des messages (5 min, 0 €)
1. **Keys**, bouton **+**. **Key Name** : `Elenchos messages`.
2. Cochez **Apple Push Notification service (APNs)**, puis **Configure** : environnement **Production**, type **Team Scoped**. **Save**.
3. **Continue**, **Register**. Apple affiche la clé, avec le bouton **Download** : touchez-le. Un fichier `AuthKey_…p8` arrive dans vos Téléchargements.
4. Notez le **Key ID** affiché (10 signes).
5. Dans votre gestionnaire, créez une fiche « Elenchos messages » : le Key ID, et le contenu du fichier collé dans les notes (ouvrez-le avec TextEdit ou le Bloc-notes, **Tout sélectionner**, copier). Gardez le fichier jusqu'au premier soir réussi (5.4).

> **Apple ne donne ce fichier qu'une fois.** S'il est perdu, on révoque la clé et on en crée une autre, gratuitement (partie 6).

### 1.5 La clé de connexion (5 min, 0 €)
Elle sert au serveur pour retirer Elenchos du compte Apple d'un joueur qui fait « Tout effacer ». Elle ne servira qu'à l'étape 2 ; nous la créons maintenant pour ne pas vous faire revenir chez Apple.
1. **Keys**, **+**. **Key Name** : `Elenchos connexion`.
2. Cochez **Sign in with Apple**, puis **Configure** : **Primary App ID** = `Elenchos (io.github.ppcrepin.elenchos)`. **Save**.
3. **Continue**, **Register**, **Download**. Notez le **Key ID**. Vous voyez maintenant deux clés dans **Keys**.
4. Rangez-la comme en 1.4, dans une fiche « Elenchos connexion ».

### 1.6 Votre numéro d'équipe (1 min, 0 €)
developer.apple.com/account › **Membership details** : le **Team ID** (10 signes). Notez-le.

### 1.7 La date de renouvellement de votre compte Apple (1 min, 0 € aujourd'hui)
Même page, **Membership details** : la date d'expiration ou de renouvellement de votre adhésion ▲. Notez-la, et si le renouvellement est automatique. Il coûte environ 99 € par an, à cette date. Vous nous l'écrirez (partie 4) : l'équipe vous le rappellera une semaine avant, avec le choix de continuer ou d'arrêter (D-063).

### 1.8 La fiche de l'application (5 min, 0 €)
App Store Connect › **Apps**, bouton **+**, **New App** :
- **Platforms** : iOS ;
- **Name** : `Elenchos`. Si Apple répond que le nom est pris, essayez `Elenchos – le jeu` : le nom pourra encore changer ;
- **Primary Language** : French (France) ;
- **Bundle ID** : choisissez `Elenchos - io.github.ppcrepin.elenchos` dans la liste ;
- **SKU** : `elenchos-1` (une référence interne, jamais montrée) ;
- **User Access** : **Full Access** ; **Create**. La page de l'application s'ouvre.

Dans TestFlight, vos testeurs verront votre nom comme éditeur : le compte est à votre nom (D-042).

### 1.9 Demander l'accès à la clé de fabrication (2 min puis attente, 0 €)
App Store Connect › **Users and Access**, onglet **Integrations**, **App Store Connect API**, bouton **Request Access**. Cochez l'accord, **Submit**. Apple répond plus tard, par e-mail ou sur cette même page ▲.

> **Le risque chez Apple.** Apple étudie chaque demande au cas par cas, sans délai connu. S'il refuse ou ne répond pas au bout de 48 heures, l'équipe passe à la « signature à la main » : 11 gestes de plus chez Apple et chez GitHub, environ 55 minutes, gratuits (dont un mot de passe pour app à ranger dans le coffre GitHub, pour l'envoi à Apple sans clé de fabrication). Ses gestes sont déjà écrits, dans `docs/etape-6/plan-b-signature.md` : vous ne les faites que quand l'équipe vous écrit « on passe au plan B ». En dernier recours, un Mac loué une journée, présenté d'abord avec son prix (D-063). Même avec l'accès, personne ne sait d'avance si la fabrication sans Mac passera du premier coup : c'est ce que l'étape 1 vérifie.

### 1.10 Le groupe de testeurs (3 min, 0 €)
App Store Connect › **Apps** › Elenchos, onglet **TestFlight**, **Internal Testing**, bouton **+** :
1. Nom du groupe : `Porteur`. Cochez **Enable automatic distribution**. **Create**.
2. **Invite Testers** : cochez-vous, **Add**. Votre nom apparaît dans le groupe.

Vous êtes ainsi testeur « interne » : Apple ne relit pas l'application avant de vous l'ouvrir. Ensuite, l'envoi à l'App Store, après deux vraies révélations (D-075).

### 1.11 La clé de fabrication, dès qu'Apple a donné son accord (5 min, 0 €)
1. **Users and Access** › **Integrations** › **App Store Connect API**, onglet **Team Keys**, **Generate API Key** (ou **+**).
2. **Name** : `GitHub fabrication`. **Access** : **Admin**. **Generate**.
3. **Download API Key** (une seule fois) : un fichier `AuthKey_…p8`.
4. Notez le **Key ID** de la clé, et l'**Issuer ID**, affiché au-dessus de la liste (une longue suite avec des tirets).
5. Enchaînez avec la partie 2. Une fois les secrets rangés chez GitHub, supprimez ce fichier et videz la corbeille : si un jour il en faut un autre, on en crée un.

> **C'est une clé puissante** : elle peut tout faire dans votre App Store Connect. Elle ne vivra que dans le coffre de GitHub (partie 2) et se révoque d'un clic, sur cette même page.

---

## 2. GitHub (environ 10 minutes, 0 €)

Vous créez un coffre à secrets (GitHub dit « environment ») que seule la fabrication de l'application peut ouvrir, et seulement depuis la branche `mise-en-ligne`. Gratuit tant que le dépôt reste public.

Si le coffre `testflight` existe déjà, avec `APPLE_ID_EQUIPE`, allez directement au point 5 : il ne reste que les trois secrets `ASC_…` de 1.11.

1. `https://github.com/ppcrepin/elenchos`, onglet **Settings**, puis **Environments** dans la colonne de gauche, **New environment**.
2. Nom : `testflight` (exactement). **Configure environment**.
3. **Deployment branches and tags** : choisissez **Selected branches and tags**, puis **Add deployment branch or tag rule** : type **Branch**, motif `mise-en-ligne`, **Add rule**. Cette branche n'existe pas encore : c'est normal.
4. Ne cochez pas **Required reviewers**.
5. **Environment secrets**, **Add environment secret**, quatre fois (trois si `APPLE_ID_EQUIPE` est déjà là) :

| Nom (exactement) | Valeur |
|---|---|
| `ASC_CLE_ID` | le Key ID de la clé de fabrication (1.11) |
| `ASC_EMETTEUR_ID` | l'Issuer ID (1.11) |
| `ASC_CLE_P8` | tout le contenu du fichier de 1.11, ouvert avec le Bloc-notes (clic droit sur le fichier › **Ouvrir avec** › **Bloc-notes** ▲), lignes « BEGIN » et « END » comprises, tel quel |
| `APPLE_ID_EQUIPE` | le Team ID (1.6) |

Vous voyez les quatre noms ; GitHub ne remontre jamais les valeurs. Pour en corriger une, on la remplace (**Update**). Les clés de 1.4 et 1.5 ne vont **pas** chez GitHub.

---

## 3. Scalingo (environ 1 heure ; 0 € pendant 30 jours, puis environ 26 € TTC par mois)

**Quand :** quand l'équipe vous écrit que le serveur est prêt à être installé. L'essai gratuit commence le jour de l'ouverture du compte : autant ne pas en perdre de jours.

> **La carte (D-055).** Scalingo demande une carte pour ouvrir l'essai de 30 jours. Rien n'est prélevé pendant l'essai ; Scalingo vous écrit 3 jours et 1 jour avant la fin. À la fin, **la facturation commence d'elle-même** si l'application ou la base existent encore : environ 26 € TTC par mois (le serveur et la base, dans leur plus petite taille). Deux garde-fous : **notez la date de fin d'essai** le jour de l'ouverture ; l'équipe vous présente la suite, continuer ou tout supprimer, **au plus tard une semaine avant**.
>
> **Ne touchez jamais le bouton « Stop free trial »** : il lance la facturation tout de suite.
>
> **Déjà un compte Scalingo ?** N'en créez pas un second, et écrivez-nous d'abord sa date d'ouverture : l'essai court depuis ce jour-là, et s'il est fini, créer l'application coûterait tout de suite.

> **Prudence (bulletin de sécurité de Scalingo du 12 août 2026).** Un mot de passe propre à Scalingo. Ne suivez jamais le lien d'un e-mail « Scalingo » : ouvrez `https://dashboard.scalingo.com` à la main. Aucun nom d'application ou de base ne contient un prénom.

### 3.1 Créer le compte (10 min ; 0 €, la carte est enregistrée, rien n'est prélevé)
1. `https://auth.scalingo.com/users/sign_up`, choisissez **Personal**.
2. Votre adresse e-mail, un mot de passe fort, propre à Scalingo, rangé dans votre gestionnaire.
3. **Avant de toucher le bouton**, faites une capture de cet écran, où vous acceptez les conditions de Scalingo : gardez-la chez vous, c'est votre preuve. Puis **Sign up with email**.
4. Si l'écran vous laisse entrer dans le tableau de bord avant la carte, faites d'abord 3.2, puis revenez ici ▲.
5. **Billing**, onglet **Billing profile**, **Add billing informations** : **Individual**, à votre nom ; **Save these billing informations** ; puis ajoutez la carte. C'est ce qui démarre l'essai.
6. **Notez la date de fin d'essai : la date du jour, plus 30 jours.**

### 3.2 La double vérification (5 min, 0 €)
1. Menu de votre compte, **User Settings** › **Authentication**.
2. Bloc **Two-factor Authentication (2FA)**, **Enable**.
3. Scannez le code avec une application de codes (l'app Mots de passe de l'iPhone sait le faire), tapez le code à six chiffres, **Validate**.
4. **Copiez les codes de secours** dans votre gestionnaire. Ne sautez pas ce point. **Confirm**.

### 3.3 Relier Scalingo à GitHub (2 min, 0 €)
`https://dashboard.scalingo.com/account/integrations`, catégorie **GitHub**, **Connect**. GitHub demande votre autorisation : acceptez. La catégorie GitHub se dit alors reliée.

### 3.4 Créer l'application (5 min ; gratuite pendant l'essai, puis dans les 26 €)
1. Tableau de bord, **Create an application +**.
2. Nom : `elenchos` (pris ? `elenchos-jeu`). Région : **osc-fr1** (« Paris - Outscale »). Projet : celui proposé. Ne cochez pas « Health data hosting ». **Create app**.
3. **Deployment method** ▲ : **n'installez rien aujourd'hui**. Passez cet écran si vous le pouvez. S'il impose un dépôt et une branche : `main` ne doit jamais être choisie, et `mise-en-ligne` n'existe pas encore ; arrêtez-vous et écrivez-nous.

Votre serveur aura pour adresse `https://elenchos.osc-fr1.scalingo.io` (avec le nom choisi).

### 3.5 La base de données (10 min ; gratuite pendant l'essai, puis dans les 26 €)
1. Dans l'application, onglet **Resources**, bloc **Addons**, **Add an addon**.
2. **PostgreSQL**, **Go to plan selection**, le plus petit plan (« Starter 512M » ▲ ; l'essai n'autorise que lui). **Finish**.
3. Dans le tableau de bord de la base : **Settings** › **Internet Access**, bloc **Force TLS connections**, **Enable** (la connexion à la base est toujours chiffrée).

Laissez les sauvegardes programmées comme elles sont : elles protègent le jeu. **Ne faites jamais de sauvegarde manuelle** : elle survivrait un mois à l'effacement de la base. L'addon PostgreSQL apparaît dans **Resources**.

### 3.6 Deux réglages de l'application (3 min, 0 €)
1. **Settings** › **Public Routing**, bloc **Force HTTPS** : activez.
2. N'activez pas les **journaux du routeur** (désactivés par défaut) : ils noteraient chaque visite, gardée un an. Ne changez pas non plus le nombre ni la taille des conteneurs : le montant de 26 € suppose un seul conteneur, de taille par défaut ▲.

### 3.7 Les réglages (15 min, 0 €)
Onglet **Environment** de l'application. Ajoutez ces lignes, une par une (le nom avant le « = », la valeur après) ou en bloc ▲.

**Pas secrets** (remplacez `elenchos` si vous avez pris un autre nom) :
```
ADRESSE_PUBLIQUE=https://elenchos.osc-fr1.scalingo.io
PROJECT_DIR=jeu
APPLE_ID_APPLICATION=io.github.ppcrepin.elenchos
FABRICATION_MINIMALE=0
PREMIER_JOUR=2026-12-21
```
- `PREMIER_JOUR` : **la veille du jour où vous posez les trois clés du serveur (5.2). Si vous les posez le mardi 22 avant 16h30, écrivez 2026-12-21** (D-077, point 4, à ratifier).
  - Le premier texte du jeu s'ouvre à 18h le jour écrit, ici le lundi 21 : il est donc déjà ouvert quand vous entrez dans Elenchos (5.3). Vous y répondez tout de suite, et sa révélation commune a lieu le lendemain de 5.2, à 18h.
  - Vous relirez cette date juste avant 5.2. Si vous commencez 5.2 avant 16h30 : la veille de ce jour-là. Après 16h30 : le jour même. Dans ce cas, le premier texte s'ouvre à 18h ce jour-là, et sa révélation a lieu le surlendemain à 18h.
  - **Ne la changez jamais une fois le serveur démarré avec ses clés (5.2)** : le calendrier des textes est bâti dessus, et le serveur refuserait les textes.

**Vous, le responsable du jeu** (pas secrets, mais publics : ils s'affichent sur la carte d'accord, dans « Qui, durée, droits » et sur la page publique du serveur) :
```
RESPONSABLE=…votre prénom et votre nom
RESPONSABLE_PRENOM=…votre prénom
RESPONSABLE_CONTACT=…une adresse e-mail
```
- `RESPONSABLE` : 80 signes au plus, sans < ni >. `RESPONSABLE_PRENOM` : 40 signes au plus, sans @, ni /, ni « : ».
- `RESPONSABLE_CONTACT` : l'adresse où les joueurs, et Apple, vous écrivent. Elle sera visible de tous : choisissez celle que vous acceptez de montrer.

**Apple** (tirés de votre gestionnaire, partie 1) :
```
APPLE_ID_EQUIPE=…le Team ID (1.6)
APPLE_ID_CLE_MESSAGES=…le Key ID de la clé des messages (1.4)
APPLE_CLE_MESSAGES=…le contenu du fichier de 1.4, sur une seule ligne
APPLE_ID_CLE_CONNEXION=…le Key ID de la clé de connexion (1.5)
APPLE_CLE_CONNEXION=…le contenu du fichier de 1.5, sur une seule ligne
```
**Mettre un fichier .p8 sur une seule ligne** (Scalingo gère mal les valeurs sur plusieurs lignes) : ouvrez le fichier avec le Bloc-notes (clic droit sur le fichier › **Ouvrir avec** › **Bloc-notes** ▲) ; cliquez au tout début de la deuxième ligne et appuyez une fois sur la touche **Retour arrière** (celle qui efface vers la gauche, au-dessus de **Entrée**) : la deuxième ligne remonte au bout de la première. Recommencez jusqu'à ce que tout tienne sur une ligne (cinq fois environ), sans rien retirer d'autre. **Tout sélectionner** (Ctrl+A), copiez (Ctrl+C), collez comme valeur. Fermez **sans enregistrer** (si le Bloc-notes le demande : **Ne pas enregistrer** ▲). Après le premier soir réussi (5.4), supprimez les deux fichiers des Téléchargements : leur copie reste dans votre gestionnaire.

**Les trois clés du serveur** (`SECRET_SESSION`, `CLE_REPONSES`, `CLE_IDENTITES`) : ne les ajoutez pas maintenant. Elles viennent quand Elenchos est dans TestFlight (5.2) : tant qu'elles manquent toutes les trois, le serveur ne fait rien d'autre que servir une page qui les crée au hasard dans votre navigateur.

**Google** (`GOOGLE_ID_CLIENT`, `GOOGLE_SECRET_CLIENT`) : seulement quand l'équipe vous en donne les gestes. Sans eux, Elenchos propose seulement la connexion avec Apple.

N'ajoutez rien d'autre. Ne touchez pas à `SCALINGO_POSTGRESQL_URL`, posé par Scalingo avec la base, et ne la copiez nulle part. **Ni `FIN_DU_TEST`, ni `COMPTE_PORTEUR`** : ils ne servent plus (D-075 ; et « Créer mon cercle », D-077 point 1) ; si vous les aviez déjà ajoutés, supprimez-les avant 5.1. `LIEN_APP_STORE`, l'adresse d'Elenchos dans l'App Store, viendra le jour de la sortie : l'équipe vous écrira la ligne.

---

## 4. Ce que vous nous écrivez (2 minutes)

Aucun de ces messages ne contient de secret.

**À la fin de la partie 3**, dans la conversation :
> Application Scalingo : elenchos. Fin de l'essai Scalingo : [date]. Renouvellement Apple : [date], automatique [oui/non].

L'équipe en tire l'adresse du serveur, que l'application doit connaître, et vous préviendra une semaine avant chacune des deux dates.

**Le jour de la mise en ligne**, quand l'équipe vous dit que tout est relu :
> Allez-y.

**Quand vous avez fini 1.11 et la partie 2** :
> Partie 2 faite.

Jusqu'à la sortie sur l'App Store, cet « allez-y » écrit le jour même suffit, à toute heure et tout jour (D-075). Sans lui, rien ne part. Celui du jour J vaut pour la mise en ligne (5.1), et pour la fabrication de votre application si elle part le même jour. Sinon, l'équipe vous redemande un « allez-y » le jour où elle la lance. Chaque nouvelle version, y compris un correctif après un échec, demande un nouvel « allez-y », et l'envoi à Apple pour l'App Store aussi.

---

## 5. La mise en ligne, puis les premiers soirs

### 5.1 Brancher la branche, puis une minute sur votre iPhone (le jour J, 20 min, 0 €)
Dès que l'équipe vous écrit qu'elle a poussé le code sur `mise-en-ligne` :
1. Application `elenchos`, onglet **Deploy** › **Configuration** : dépôt `ppcrepin/elenchos`, branche **`mise-en-ligne`**, **Automatic deployments** activé. Si un réglage « Review apps » (ou « Deploy review apps ») est proposé ▲, laissez-le **désactivé** : il créerait d'autres applications, facturées, à partir de code que personne n'a relu.
2. Si aucune installation n'a démarré au bout d'une minute, ouvrez **Manual deployment**, toujours dans **Deploy** : branche `mise-en-ligne`, puis le bouton qui lance l'installation ▲. C'est normal : le code est déjà sur la branche, et Scalingo n'installe de lui-même qu'au prochain envoi de l'équipe, pas au moment où vous branchez.
3. Attendez la fin (quelques minutes). Si l'installation échoue, copiez-nous son message d'erreur, rien d'autre. Jusqu'à la sortie, elle part à toute heure : son journal le dit par la ligne « Horaires : règle suspendue jusqu'à la sortie (D-075). » ▲. Une fois l'installation finie, onglet **Logs** de l'application ▲ : une ligne contient « mode preparation ». C'est le signe attendu : le serveur attend ses trois clés (5.2).
4. **Votre compte Apple sur l'iPhone (1 min) ▲.** Ouvrez **Réglages** et touchez votre nom, tout en haut. Si une ligne, en haut des Réglages ou sur la page de votre nom, dit que l'iPhone ou le compte est « géré par » une organisation, arrêtez-vous et écrivez-nous « compte géré », sans le nom de l'organisation : un compte géré peut refuser TestFlight ou « Continuer avec Apple » (5.3), et l'équipe doit le savoir avant. Sinon, rien à faire.

Arrêtez-vous ici. Le serveur attend ses clés et ne fait rien d'autre. Vous ferez 5.2 quand l'équipe vous écrira « Elenchos est dans TestFlight ».

D'ici là, tant qu'Apple n'a pas donné son accord (1.9), regardez sa page une fois le matin et une fois l'après-midi. Dès l'accord : 1.11, puis la partie 2, puis « Partie 2 faite » (partie 4). Sans réponse d'Apple au bout de 48 heures, écrivez-le-nous (partie 6).

### 5.2 Les trois clés du serveur (quand l'équipe vous écrit « Elenchos est dans TestFlight », 15 min, 0 €)
Depuis 5.1, le serveur tourne sans ses trois clés : il ne fait rien d'autre que servir une page qui les crée au hasard **dans votre navigateur**. Elle n'envoie rien, ni à nous ni ailleurs, et ne garde rien. Faites-le dès que l'équipe vous écrit « Elenchos est dans TestFlight ». D'abord, relisez `PREMIER_JOUR` (3.7), dans l'onglet **Environment**, et corrigez-la s'il le faut, avant d'ajouter les clés : le redémarrage du geste 5 la prendra en compte. Puis enchaînez avec 5.3 sans attendre.
1. Sur votre ordinateur, ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer` (avec le nom choisi en 3.4). La page « Préparer le serveur » s'affiche. L'adresse seule, sans `/preparer`, affiche « Service indisponible. » : c'est normal à ce stade.
2. Touchez **Créer les trois clés**, puis **Copier les trois lignes**.
3. Collez-les dans une nouvelle fiche de votre gestionnaire de mots de passe, « Elenchos serveur ».
4. Chez Scalingo, onglet **Environment** : ajoutez les trois lignes, en bloc ou une par une (le nom avant le « = », la valeur après) ▲. Enregistrez.
5. Redémarrez l'application : bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant : enregistrer ne suffit pas (la documentation de Scalingo demande ce redémarrage après l'ajout d'un réglage). Si Scalingo vous propose lui-même de redémarrer, acceptez : cela revient au même.
6. Deux minutes plus tard, chez Scalingo, onglet **Logs** de l'application ▲ : la dernière ligne qui contient « demarrage » doit contenir **« pret »**. C'est le signe que le serveur a démarré avec ses clés.
   - Deux lignes « reglages incomplets » sont normales : l'une nomme `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT` (tant que Google n'est pas réglé), l'autre `LIEN_APP_STORE`. Si une ligne « reglages incomplets » nomme autre chose, par exemple `APPLE_CLE_MESSAGES` ou `RESPONSABLE_CONTACT`, le serveur tourne, mais sans la fonction de ce réglage : écrivez-nous ce nom, sans sa valeur.
   - **Si une ligne contient « erreur » suivi de « 42501 »**, et qu'aucune ligne « pret » ne vient, Scalingo ne permet pas au serveur de créer ses rôles. Vous la voyez dans ce même onglet **Logs**, juste sous la ligne « migrations jouees » : `{"evenement":"erreur","erreur":"42501"}`. Onglet **Environment**, ajoutez la ligne `MODE_ROLES=repli` (ce n'est pas un secret), enregistrez, puis redémarrez (geste 5). Ne créez pas d'autres clés : aucune n'est perdue, le serveur s'est arrêté avant de les enregistrer. Envoyez-nous une capture de ces lignes du journal : elles ne contiennent aucun secret, le serveur n'y écrit que des mots d'une liste fermée. Après le redémarrage, une ligne « roles » dit « repli », puis vient « pret » : c'est normal. Pour tout autre code qui suit « erreur », écrivez-nous ce code.
   - Allez à la partie 6 si la ligne « demarrage » dit « reglages incomplets » ou « pas de base », si une ligne dit « cles changees » ou « textes refuses », ou si rien ne vient au bout de dix minutes ; et ne créez pas d'autres clés.
   - Rechargée, la page « Préparer le serveur » ne doit plus s'afficher. Si elle s'affiche encore, c'est l'ancien serveur, sans clés, qui répond toujours ▲ : le nouveau n'a pas démarré. Ne créez pas d'autres clés, et regardez l'onglet **Logs**. Une page vide ou d'erreur ne prouve rien à elle seule : seule la ligne « pret » le prouve.
7. **La page publique (1 min).** Une fois « pret » vu, ouvrez `https://elenchos.osc-fr1.scalingo.io/confidentialite` (avec le nom choisi en 3.4). La page « Qui, durée, droits » doit s'afficher, avec votre prénom et votre adresse de contact. C'est la page qu'Apple ouvre pour la confidentialité et l'assistance : sans elle, Apple refuserait Elenchos. Si elle affiche « Service indisponible. », onglet **Environment**, vérifiez `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` : présents, écrits comme en 3.7. Corrigez, enregistrez, redémarrez (geste 5), puis rouvrez la page. Si elle reste indisponible, écrivez-le-nous.

Ne rechargez pas la page « Préparer le serveur » avant d'avoir tout collé : elle créerait d'autres clés.

> **`CLE_REPONSES` et `CLE_IDENTITES` ne changent jamais.** Sans elles, les réponses deviennent illisibles et les comptes introuvables. Gardez-en la copie. Si un jour la page « Préparer le serveur » s'affiche de nouveau, ne créez pas de nouvelles clés : écrivez-nous. Le serveur s'en protège aussi : il retient une empreinte de ces deux clés à son premier démarrage (une empreinte ne permet pas de retrouver la clé), et refuse de démarrer avec d'autres. Rien n'est alors perdu : il suffit de remettre les clés de votre fiche (partie 6).

### 5.3 Elenchos sur votre iPhone (juste après 5.2, 20 min, 0 €)
1. App Store : installez **TestFlight**, l'application gratuite d'Apple (vous pouvez le faire avant).
2. Si votre iPhone n'est pas sur le compte Apple de votre compte développeur : Réglages › votre nom › **Contenu multimédia et achats** › **Se déconnecter**, puis connectez-vous avec le compte développeur. Vos photos, vos messages et iCloud ne changent pas ▲. Si l'iPhone refuse, arrêtez-vous et écrivez-nous.
3. Un e-mail d'Apple arrive à l'adresse de votre compte Apple. Ouvrez-le sur l'iPhone : **View in TestFlight**, puis **Accepter** et **Installer** ▲. Il se peut aussi qu'Elenchos apparaisse directement dans TestFlight ▲ : touchez **Installer**.
4. Ouvrez Elenchos et touchez **Créer mon cercle**. Elenchos vous guide ▲ : la carte d'accord (lisez-la, puis acceptez), trois textes auxquels vous répondez, votre pseudo, votre compte avec **Continuer avec Apple** (confirmez par Face ID ou par votre code), puis le nom de votre cercle. Ne touchez pas « J'ai déjà un compte » : votre compte n'existe pas encore.
   « Continuer avec Apple » prend le compte Apple de l'iPhone (celui du haut des Réglages). Si la fenêtre d'Apple ne s'ouvre pas ou refuse, n'insistez pas : écrivez-nous ses mots. La phrase de l'écran « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école » vise un compte géré par un employeur : si 5.1 (geste 4) n'a rien montré, continuez.
5. Répondez au texte du jour qu'Elenchos vous montre ▲ : c'est celui de la première révélation commune, le lendemain à 18h (3.7). Si vous avez commencé 5.2 après 16h30, aucun texte n'est encore ouvert : Elenchos vous montre directement l'attente ▲. Faites le geste 6, puis répondez au premier texte après 18h ; sa révélation a lieu le surlendemain (3.7).
6. Sur l'écran qui suit, touchez **Recevoir le message de 18h**, puis **Autoriser** dans la fenêtre de l'iPhone. L'écran dit « C'est fait. À 18h. » Le même bouton se trouve aussi dans les Réglages d'Elenchos.
7. Pour finir (1 min) : **Moi** › **Réglages** › **Signaler un problème** (« Aide » est un titre de cet écran). La feuille montre votre adresse de contact ▲. C'est le chemin que les notes pour Apple donnent au relecteur.

### 5.4 Les premiers soirs (2 minutes vers 18h05, 0 €)
Chaque soir jusqu'à l'envoi à Apple, à partir du soir de 5.3 si vous l'avez finie avant 18h :
1. Vers 18h05, regardez l'écran verrouillé, ou le centre de notifications (glissez depuis le haut de l'écran). Le message attendu vient d'Elenchos et commence par **« 18h. »**, par exemple « 18h. La question d'aujourd'hui t'attend. » Touchez-le : il ouvre le texte du jour.
2. L'iPhone indique quand il est arrivé (« il y a 5 min », ou l'heure) ▲.
3. Écrivez une ligne dans la conversation, par exemple :
   > Soir 1 : arrivé à 18h00.
   >
   > Soir 2 : rien à 18h05, iPhone allumé, avec du réseau.

Si une Concentration (Ne pas déranger, Sommeil…) ou un Résumé programmé était actif vers 18h, ajoutez-le à la ligne : ils peuvent retenir l'affichage. Un soir où l'iPhone était éteint ne compte pas : on en ajoute un.

La première révélation commune a lieu le lendemain de 5.2 à 18h (le mercredi 23, si vous posez les clés le mardi 22 avant 16h30), ou le surlendemain si vous les avez posées après 16h30 ; la deuxième, le jour suivant. Après ces deux révélations, l'équipe vous propose l'envoi à Apple (D-075).

---

## 6. En cas de souci

**D'abord, rien d'urgent.** Arrêtez-vous là où vous êtes et écrivez-nous dans cette conversation, en une ligne : le numéro du geste (par exemple « 3.4 ») et les mots exacts de l'écran, sans secret. Une capture d'écran est bienvenue si elle ne montre aucun secret, ni aucune réponse dans Elenchos (voir plus bas).

| Ce qui arrive | Ce que vous faites |
|---|---|
| Apple refuse l'accès, ou ne répond pas au bout de 48 heures (1.9) | Écrivez-le-nous : l'équipe passe à la signature à la main : ses gestes sont écrits dans `docs/etape-6/plan-b-signature.md` (environ 55 minutes, gratuits). Vous les faites quand elle vous écrit « on passe au plan B » (encadré de 1.9). |
| Le nom est pris chez Apple (1.8) ou chez Scalingo (3.4) | Prenez le nom proposé à côté, et dites-nous celui de Scalingo (partie 4). |
| L'installation échoue chez Scalingo (5.1) | Copiez-nous son message d'erreur, rien d'autre. |
| Vous posez les clés (5.2) un autre jour que prévu | Avant 5.2 : relisez `PREMIER_JOUR` (3.7) et corrigez-la : la veille du jour de 5.2 si vous commencez avant 16h30, le jour même après. Puis continuez. Après 5.2 : n'y touchez plus, écrivez-nous. |
| La page « Préparer le serveur » ne s'affiche pas, ou le navigateur tourne sans fin (5.2, geste 1) | N'ajoutez aucun réglage. Écrivez-nous les mots exacts de l'écran et l'état de l'application dans le tableau de bord de Scalingo ▲. |
| Le serveur ne démarre pas (Scalingo le signale, ou Elenchos dit « Elenchos ne répond pas pour l'instant ») | Onglet **Logs** de l'application : sur la ligne qui contient « reglages incomplets », copiez-nous seulement les noms en majuscules. Sur toute ligne qui contient « erreur », copiez-nous aussi le code qui suit, par exemple `42501` (voir 5.2, geste 6). `LIEN_APP_STORE`, et les noms qui commencent par `GOOGLE_` tant que Google n'est pas réglé, y figurent : c'est normal. L'équipe peut vous demander d'ajouter une ligne, par exemple `MODE_ROLES=repli` : ce n'est pas un secret. |
| Le serveur ne démarre pas, et l'onglet **Logs** montre une ligne qui contient « cles changees » | Une des clés du serveur n'est plus celle du premier démarrage : le serveur refuse de démarrer pour ne rien perdre. Ne créez pas de nouvelles clés. Onglet **Environment**, remettez les trois lignes de votre fiche « Elenchos serveur », puis redémarrez (5.2, geste 5). Écrivez-nous le nom en majuscules qui suit « manquants » sur cette ligne, sans aucune valeur. |
| L'onglet **Logs** montre une ligne qui contient « textes refuses » | Copiez-nous seulement le code qui suit (par exemple `C31`). Le serveur tourne quand même, avec les textes qu'il avait déjà. |
| Elenchos dit « Aucun compte Elenchos n'est lié à ce compte Apple » (5.3) | Vous avez touché « J'ai déjà un compte ». Revenez en arrière et touchez **Créer mon cercle**. Si le message revient, écrivez-le-nous ; ne réessayez pas en boucle. |
| Pas de message à 18h05 (5.4) | Vérifiez : iPhone allumé, réseau, **Réglages › Notifications › Elenchos** autorisé. Regardez si l'application est en marche dans le tableau de bord de Scalingo ▲. Envoyez votre ligne du soir. **Ne redémarrez rien** sans nous en parler. Le soir manqué est ajouté. |
| Une clé ou un fichier .p8 est perdu | Pas grave : on révoque la clé (même page que sa création, **Revoke**), on en crée une autre, gratuitement, et vous la ressaisissez là où vivait l'ancienne (GitHub ou Scalingo). |
| Une clé a été montrée (envoyée, capturée, collée au mauvais endroit) | Même chose, tout de suite. Écrivez-nous « une clé a été exposée », sans sa valeur. |
| Un e-mail « Apple », « GitHub » ou « Scalingo » vous demande d'agir | Ne cliquez pas. Ouvrez le site à la main. |

Jusqu'à la sortie seulement, nous vous demandons parfois un extrait du journal du serveur (onglet **Logs**) : il n'y a pas encore d'autres joueurs que vous et le relecteur d'Apple, et le journal ne contient que des mots d'une liste fermée. Avec de vrais joueurs, aucun extrait de journal ne nous sera demandé (D-052, point 3).

**Ce que vous ne faites jamais :**
- nous envoyer une clé, un mot de passe, un code, le contenu d'un fichier .p8, ni une capture de l'onglet **Environment** de Scalingo, des secrets de GitHub ou d'un fichier .p8 ouvert ;
- nous envoyer une capture d'Elenchos qui montre une réponse, la vôtre ou celle d'un proche : cette conversation est tenue par une IA, et le jeu promet qu'aucune réponse ne va à une IA ;
- toucher **Stop free trial** chez Scalingo ;
- faire une sauvegarde manuelle de la base ;
- choisir la branche `main` chez Scalingo ;
- changer `CLE_REPONSES` ou `CLE_IDENTITES` ;
- une fois Elenchos sur l'App Store : changer un réglage ou redémarrer le serveur de 15h à 19h ou le dimanche (les heures reviennent à la sortie) ;
- sans nous en parler : rendre le dépôt GitHub privé (la fabrication deviendrait payante), supprimer l'application ou la base chez Scalingo (le jeu perdrait ses données).

---

## Ce qui n'est pas encore sûr

- **L'installation chez Scalingo** : jusqu'à la sortie, aucune vérification de GitHub ne tourne sur `mise-en-ligne` ; Scalingo installe dès que le code y arrive. Si rien ne démarre, c'est 5.1, geste 2.
- **Ce qui est déjà prouvé** : la fabrication pour le simulateur, sans signature, a réussi sur GitHub le 16 octobre 2026 (« App - simulateur », exécution n° 1) : le Swift compile et l'application s'ouvre. Ce qui reste à prouver, c'est la signature et l'envoi à Apple.
- **Chez Apple** : l'accord pour la clé de fabrication (1.9) ; le rôle **Admin** de cette clé, nécessaire d'après des développeurs, pas d'après Apple ; la fabrication sans Mac du premier coup.
- **Les écrans marqués ▲.**
- **L'effacement après 12 mois sans ouverture**, promis dans « Qui, durée, droits », n'est pas encore construit : à construire avant le 22 décembre 2027 (D-077, point 7, à ratifier).
- **Le redémarrage chez Scalingo** (règle 3, 5.2) : sa documentation dit que les réglages sont donnés au serveur quand il démarre, et demande de redémarrer l'application après l'ajout d'un réglage (pages « Environment Variables », mise à jour le 20 mars 2026, et « Access Your Database », le 9 février 2026, relues le 16 octobre 2026). Elle ne dit pas si son tableau de bord propose ou fait lui-même ce redémarrage. D'où le redémarrage à la main, sans risque s'il était déjà fait.
- **Le serveur, page des trois clés comprise (5.2), n'a encore jamais tourné chez Scalingo, ni écrit au vrai service d'Apple** : il a passé ses tests sur les machines de l'équipe. C'est précisément ce que les premiers soirs vérifient.
