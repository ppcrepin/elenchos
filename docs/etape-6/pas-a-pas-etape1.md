# Voir le jeu sur votre iPhone dès l'étape 1 : votre pas-à-pas

> **Mardi 22 décembre au matin : environ 20 minutes, puis vous vous arrêtez.**
>
> **Déjà fait** : la partie 1, sauf 1.11 ; la partie 3 (Scalingo) ; dans la partie 2, le coffre `testflight`, sa règle `mise-en-ligne` et le secret `APPLE_ID_EQUIPE` ; la demande d'accès à Apple (1.9), le lundi 21 décembre au soir.
>
> **Ce matin-là, dans l'ordre :**
> 1. L'équipe vous pose la question « Allez-y ». Vous choisissez « Allez-y » dans le QCM, ou vous l'écrivez (partie 4) : les deux valent votre « allez-y » écrit du jour (D-075). Le code ne part qu'une fois les relectures refaites finies (D-071), et l'équipe vous écrit « Le code est sur mise-en-ligne ».
> 2. L'équipe vous écrit « Le code est sur mise-en-ligne ». Vous faites 5.1, et rien d'autre : la mise en ligne chez Scalingo, une minute sur votre iPhone, une minute dans le Bloc-notes. Vous nous écrivez « 5.1 faite. »
> 3. Vous vous arrêtez.
>
> **Ensuite, vous reprenez sur deux signaux, l'un après l'autre :**
> - Apple a donné son accord (1.9), même si c'est avant 5.1 : vous faites 1.11 et la fin de la partie 2 (15 min), puis vous nous écrivez « Partie 2 faite. » L'équipe fabrique alors l'application, avec votre « allez-y » du jour. Sans accord d'Apple le mercredi 23 décembre au soir, écrivez-le-nous (partie 6).
> - L'équipe vous écrit « Elenchos est dans TestFlight », avec la date à écrire dans `PREMIER_JOUR` : vous faites 5.2 et 5.3 d'affilée (35 min).
>
> **Puis, après 5.3 et avant l'envoi à Apple :** 5.5, la connexion avec Google (25 à 40 min).

*UX, avec Back-end ; relu par Cohérence et le Vérificateur (OK avec corrections, appliquées), 21 décembre 2026 au soir ; 5.5, ajoutée ensuite, relue à part le 22 décembre 2026 par Cohérence (compatible avec réserves) et par le Vérificateur (OK avec corrections), corrections appliquées (voir tout à la fin). Écrans d'Apple et de GitHub d'après leurs pages d'aide (relevé de Front-end, 16 octobre 2026) ; écrans de Scalingo d'après sa documentation (relue le 16 octobre 2026, deux fois : la seconde pour le redémarrage, règle 3 ; copie du 21 décembre 2026 pour la répétition) et le pas-à-pas du test de 18h. Le côté serveur de 5.1 à 5.3 a été rejoué par Back-end au plus près de Scalingo le 21 décembre 2026, sans ses écrans ni un iPhone. Ce qui n'a pas pu être vérifié est marqué ▲. Ce qui a changé depuis la première version : tout à la fin. Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), compatible avec réserves, rien de faux dans 5.1 ; toutes ses corrections appliquées, relues par Cohérence le même jour (compatible avec réserves).*

**En tout : de 3 h 10 à 3 h 25 de gestes, en six fois, sur quelques jours** (le plan annonçait environ 2 heures ; le détail des gestes, Google compris, ajoute de 1 h 10 à 1 h 25), plus l'attente d'une réponse d'Apple (durée inconnue, 1.9). Il vous en reste de 1 h 35 à 1 h 50 : 5.1 le mardi 22, puis 1.11 et la fin de la partie 2, puis 5.2 et 5.3, puis 5.5, la connexion avec Google (25 à 40 min), avant l'envoi à Apple. En plus, 2 minutes chaque soir après 5.3, jusqu'à l'envoi à Apple (5.4).

**Ce que ça coûte.** Rien pendant 30 jours. Ensuite, environ 26 € TTC par mois chez Scalingo, l'hébergeur, si vous continuez : la question vous sera posée une semaine avant (D-055, D-063). Une fois Elenchos sur l'App Store, arrêter coûte environ un mois de plus (≈ 26 €) : le jeu doit prévenir les joueurs 31 jours avant (D-077, point 7, à ratifier). Tout le reste de ces gestes est gratuit, à une exception déjà engagée : votre compte Apple, qui se renouvelle chaque année pour environ 99 € (1.7). Plus tard, le domaine elenchos.fr, environ 6 à 10 € par an, vous sera présenté avec son prix avant tout achat (D-075, D-063).

**Sommaire et déroulé**

| Quand | Vous faites | Durée |
|---|---|---|
| Jour 1 (**fait**) | 1. Votre compte Apple (sauf 1.11) | 35 min |
| Quand l'équipe vous écrit « le serveur est prêt » (**fait**) | 3. Scalingo, puis 4. Ce que vous nous écrivez | 1 h |
| Le jour J, le matin : mardi 22 décembre | Votre « allez-y » écrit (4), puis **5.1 seulement** : la mise en ligne, une minute sur votre iPhone et une dans le Bloc-notes. Puis vous vous arrêtez. | 20 min |
| Dès qu'Apple a donné son accord (1.9), à tout moment | 1.11, puis 2. GitHub (les secrets qui manquent), puis « Partie 2 faite » (4). L'équipe fabrique ensuite l'application, avec votre « allez-y » du jour (4). | 15 min |
| Quand l'équipe vous écrit « Elenchos est dans TestFlight » | Écrire dans `PREMIER_JOUR` la date que l'équipe vous donne (3.7), puis 5.2 et 5.3 d'affilée : les trois clés du serveur, la page publique, Elenchos sur votre iPhone | 35 min |
| Les soirs suivants | 5.4 : le message de 18h est-il arrivé ? | 2 min par soir |
| Après 5.3, avant l'envoi à Apple | 5.5 : la connexion avec Google. Elle ne bloque pas TestFlight. Elle se fait avant l'envoi à Apple : la première version prévoit Google (D-075, point 1), et le relecteur d'Apple doit le voir. | 25 à 40 min |

En cas de souci : partie 6.

**Trois règles, pour tout ce qui suit.**
1. **Vous ne nous envoyez jamais un secret** : ni clé, ni mot de passe, ni code de connexion, de vérification ou de secours, ni le QR code de la double vérification (3.2), ni capture d'écran qui en montre un (D-048). Vous les tapez vous-même chez Apple, Google, GitHub et Scalingo, et vous les gardez dans votre gestionnaire de mots de passe (l'app Mots de passe de l'iPhone convient). Les codes d'erreur du journal, comme `42501` ou `C31`, ne sont pas des secrets : ceux-là, vous pouvez nous les écrire, recopiés seuls, jamais avec leur ligne.
2. **Ce que vous pouvez nous écrire** se limite à ce que ce guide vous demande : la partie 4, ce que demandent les parties 3 et 5 (des mots, des noms de réglages, des captures sans secret, jamais de l'onglet **Logs**), les lignes du soir (5.4), et ce que la partie 6 et les encadrés ▲ vous demandent.
3. **Rien ne se met en ligne, et rien ne part chez Apple (fabrication pour TestFlight, envoi à l'App Store), sans votre « allez-y » écrit, le jour même** (D-075). Jusqu'à la sortie sur l'App Store, c'est la seule règle : ni heures interdites, ni feu vert la veille (D-075 suspend D-043, point 2, et le feu vert de D-054 ; il n'y a pas encore de joueurs dont la révélation de 18h serait à protéger). Une fois le serveur en ligne, un réglage changé chez Scalingo ne compte qu'au démarrage suivant du serveur : après un changement, c'est vous qui redémarrez l'application (5.2). Dès la sortie, les règles d'avant reviennent : rien de 15h à 19h ni le dimanche, et votre feu vert écrit la veille.

**Cinq mots, une fois pour toutes.**
- **Clé** : un fichier, ou une ligne de lettres, qui ouvre un accès, comme un mot de passe.
- **Identifiant (ID)** : un nom fixe comme `io.github.ppcrepin.elenchos`, ou un code de 10 signes qu'Apple affiche (Team ID, Key ID).
- **Réglage** : une ligne `NOM=valeur` rangée chez Scalingo, que le serveur lit en démarrant. Scalingo dit « variable d'environnement ».
- **Fabrication** : le passage qui transforme le code en application installable. Elle tourne sur les machines de GitHub, puis Apple la traite.
- **Mise en ligne** : installer une nouvelle version du serveur chez Scalingo.

> **Écrans de mémoire (▲).** Un ▲ marque un écran ou un menu que nous n'avons pas pu voir : nous le décrivons de mémoire. Si l'écran dit autre chose, suivez l'écran s'il est clair ; sinon, arrêtez-vous et écrivez-nous. Les écrans d'Apple sont nommés ici en anglais ; si votre compte est en français, les mots changent, les places restent ▲. Ceux de Google (5.5) sont nommés en français, l'anglais entre parenthèses quand il aide.

**À avoir sous la main** : un ordinateur (Mac ou PC) pour les parties 1 à 3 ; votre iPhone, en iOS 15 ou plus récent ; vos accès à Apple et à GitHub ; votre carte bancaire (partie 3) ; pour 5.5, votre compte Google personnel.

---

## 1. Votre compte Apple (environ 40 minutes, 0 €)

**Fait, sauf 1.11**, qui attend l'accord d'Apple (1.9). Les gestes restent ici pour mémoire.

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
Elle sert au serveur pour retirer Elenchos du compte Apple d'un joueur qui fait « Tout effacer ». Elle sert dès la première version : « Tout effacer » en fait partie (D-075).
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
App Store Connect › **Users and Access**, onglet **Integrations**, **App Store Connect API**, bouton **Request Access**. Cochez l'accord, **Submit**. Apple répond plus tard, par e-mail ou sur cette même page ▲. **Fait le mardi 22 décembre vers 13h** (le lundi soir, la demande n'était pas partie) ; Apple a ouvert l'accès aussitôt, et la page a montré la liste des clés.

> **Le risque chez Apple.** Apple étudie chaque demande au cas par cas, sans délai connu. S'il refuse, ou s'il n'a pas répondu 48 heures après votre demande (le mercredi 23 décembre au soir), l'équipe passe à la « signature à la main » : 11 gestes de plus chez Apple et chez GitHub, environ 55 minutes, gratuits (dont un mot de passe pour app à ranger dans le coffre GitHub, pour l'envoi à Apple sans clé de fabrication). Ses gestes sont déjà écrits, dans `docs/etape-6/plan-b-signature.md` : vous ne les faites que quand l'équipe vous écrit « on passe au plan B ». En dernier recours, un Mac loué une journée, présenté d'abord avec son prix (D-063). Même avec l'accès, personne ne sait d'avance si la fabrication sans Mac passera du premier coup : c'est ce que l'étape 1 vérifie.

### 1.10 Le groupe de testeurs (3 min, 0 €)
App Store Connect › **Apps** › Elenchos, onglet **TestFlight**, **Internal Testing**, bouton **+** :
1. Nom du groupe : `Porteur`. Cochez **Enable automatic distribution**. **Create**.
2. **Invite Testers** : cochez-vous, **Add**. Votre nom apparaît dans le groupe.

Vous êtes ainsi testeur « interne » : Apple ne relit pas l'application avant de vous l'ouvrir. Ensuite, l'envoi à l'App Store, après deux vraies révélations (D-075).

### 1.11 La clé de fabrication, dès qu'Apple a donné son accord (5 min, 0 €)
**Fait le mardi 22 décembre, avec la partie 2.**
1. **Users and Access** › **Integrations** › **App Store Connect API**, onglet **Team Keys**, **Generate API Key** (ou **+**).
2. **Name** : `GitHub fabrication`. **Access** : **Admin**. **Generate**.
3. **Download API Key** (une seule fois) : un fichier `AuthKey_…p8`.
4. Notez le **Key ID** de la clé, et l'**Issuer ID**, affiché au-dessus de la liste (une longue suite avec des tirets).
5. Enchaînez avec la partie 2. Une fois les secrets rangés chez GitHub, supprimez ce fichier et videz la corbeille : si un jour il en faut un autre, on en crée un.

> **C'est une clé puissante** : elle peut tout faire dans votre App Store Connect. Elle ne vivra que dans le coffre de GitHub (partie 2) et se révoque d'un clic, sur cette même page.

---

## 2. GitHub (environ 10 minutes, 0 €)

Vous créez un coffre à secrets (GitHub dit « environment ») que seule la fabrication de l'application peut ouvrir, et seulement depuis la branche `mise-en-ligne`. Gratuit tant que le dépôt reste public.

**Déjà fait** : le coffre `testflight`, avec sa règle `mise-en-ligne` et le secret `APPLE_ID_EQUIPE` (points 1 à 4, et la dernière ligne du tableau). Après 1.11, allez directement au point 5 : il ne reste que les trois secrets `ASC_…`.

1. `https://github.com/ppcrepin/elenchos`, onglet **Settings**, puis **Environments** dans la colonne de gauche, **New environment**.
2. Nom : `testflight` (exactement). **Configure environment**.
3. **Deployment branches and tags** : choisissez **Selected branches and tags**, puis **Add deployment branch or tag rule** : type **Branch**, motif `mise-en-ligne`, **Add rule**. Cette branche n'existe pas encore : c'est normal.
4. Ne cochez pas **Required reviewers**.
5. **Environment secrets**, **Add environment secret**, trois fois, pour les trois lignes `ASC_…` (`APPLE_ID_EQUIPE` est déjà là) :

| Nom (exactement) | Valeur |
|---|---|
| `ASC_CLE_ID` | le Key ID de la clé de fabrication (1.11) |
| `ASC_EMETTEUR_ID` | l'Issuer ID (1.11) |
| `ASC_CLE_P8` | tout le contenu du fichier de 1.11, ouvert avec le Bloc-notes (clic droit sur le fichier › **Ouvrir avec** › **Bloc-notes** ▲), lignes « BEGIN » et « END » comprises, tel quel |
| `APPLE_ID_EQUIPE` | le Team ID (1.6), déjà rangé |

Fermez le Bloc-notes sans enregistrer. S'il garde l'onglet de la clé, refermez-le comme en 5.1, geste 5 ▲.

Vous voyez les quatre noms ; GitHub ne remontre jamais les valeurs. Pour en corriger une, on la remplace (**Update**). Les clés de 1.4 et 1.5 ne vont **pas** chez GitHub.

---

## 3. Scalingo (environ 1 heure ; 0 € pendant 30 jours, puis environ 26 € TTC par mois)

**Fait.** Les gestes restent ici pour mémoire. Juste avant 5.2, vous y changerez `PREMIER_JOUR` (3.7).

**Quand :** quand l'équipe vous écrit que le serveur est prêt à être installé. L'essai gratuit commence le jour de l'ouverture du compte : autant ne pas en perdre de jours.

> **La carte (D-055).** Scalingo demande une carte pour ouvrir l'essai de 30 jours. Rien n'est prélevé pendant l'essai ; Scalingo vous écrit 3 jours et 1 jour avant la fin. À la fin, **la facturation commence d'elle-même** si l'application ou la base existent encore : environ 26 € TTC par mois (le serveur et la base, dans leur plus petite taille). Deux garde-fous : **notez la date de fin d'essai** le jour de l'ouverture ; l'équipe vous présente la suite, continuer ou tout supprimer, **au plus tard une semaine avant**. Une fois Elenchos sur l'App Store, « tout supprimer » ne peut venir qu'un mois après l'annonce aux joueurs (D-077, point 7, à ratifier).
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
2. N'activez pas les **journaux du routeur** (désactivés par défaut) : ils noteraient chaque visite, gardée un an. Ne changez pas non plus le nombre ni la taille des conteneurs : le montant de 26 € suppose un seul conteneur, de taille par défaut ▲. Seule exception : une fuite, ou un soupçon de fuite, des données des joueurs ; on coupe alors le jeu en ramenant les conteneurs à 0 (page « si les données fuient », qui vous a été remise le 23 décembre ; vous avez validé cette exception le même jour).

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
- `PREMIER_JOUR` : **la veille du jour où vous commencez 5.2, les trois clés du serveur. Si vous commencez 5.2 le mardi 22 avant 16h30, écrivez 2026-12-21** (D-077, point 4, à ratifier).
  - Le premier texte du jeu s'ouvre à 18h le jour écrit, ici le lundi 21 : il est donc déjà ouvert quand vous entrez dans Elenchos (5.3). Vous y répondez tout de suite, et sa révélation commune a lieu le lendemain de 5.2, à 18h.
  - Vous relirez cette date juste avant 5.2. Si vous commencez 5.2 avant 16h30 : la veille de ce jour-là. Après 16h30 : le jour même. Dans ce cas, le premier texte s'ouvre à 18h ce jour-là, et sa révélation a lieu le surlendemain à 18h. Le jour venu, l'équipe vous écrit la date exacte.
  - **Ne la changez jamais une fois le serveur démarré avec ses clés (5.2)** : le calendrier des textes est bâti dessus, et le serveur refuserait les textes.

**Vous, le responsable du jeu** (pas secrets, mais publics : ils s'affichent sur la carte d'accord, dans « Qui, durée, droits » et sur la page publique du serveur) :
```
RESPONSABLE=…votre prénom et votre nom
RESPONSABLE_PRENOM=…votre prénom
RESPONSABLE_CONTACT=…votre adresse e-mail personnelle
```
- `RESPONSABLE` : 80 signes au plus, sans < ni >. `RESPONSABLE_PRENOM` : 40 signes au plus, sans @, ni /, ni « : ».
- `RESPONSABLE_CONTACT` : l'adresse où les joueurs, et Apple, vous écrivent : votre adresse personnelle, comme vous l'avez choisi (D-076, point 4). Elle sera visible de tous. Elle n'est écrite que chez Scalingo, jamais dans le dépôt.

**Apple** (tirés de votre gestionnaire, partie 1) :
```
APPLE_ID_EQUIPE=…le Team ID (1.6)
APPLE_ID_CLE_MESSAGES=…le Key ID de la clé des messages (1.4)
APPLE_CLE_MESSAGES=…le contenu du fichier de 1.4, sur une seule ligne
APPLE_ID_CLE_CONNEXION=…le Key ID de la clé de connexion (1.5)
APPLE_CLE_CONNEXION=…le contenu du fichier de 1.5, sur une seule ligne
```
**Mettre un fichier .p8 sur une seule ligne** (Scalingo gère mal les valeurs sur plusieurs lignes) : ouvrez le fichier avec le Bloc-notes (clic droit sur le fichier › **Ouvrir avec** › **Bloc-notes** ▲) ; cliquez au tout début de la deuxième ligne et appuyez une fois sur la touche **Retour arrière** (celle qui efface vers la gauche, au-dessus de **Entrée**) : la deuxième ligne remonte au bout de la première. Recommencez jusqu'à ce que tout tienne sur une ligne (cinq fois environ), sans rien retirer d'autre. **Tout sélectionner** (Ctrl+A), copiez (Ctrl+C), collez comme valeur. Fermez **sans enregistrer** (si le Bloc-notes le demande : **Ne pas enregistrer** ▲). Après le premier soir réussi (5.4), supprimez les deux fichiers des Téléchargements : leur copie reste dans votre gestionnaire. Si une ligne est mal jointe, ce n'est pas grave : le serveur lit la clé sur une ligne comme sur plusieurs (essayé en répétition).

**Les trois clés du serveur** (`SECRET_SESSION`, `CLE_REPONSES`, `CLE_IDENTITES`) : ne les ajoutez pas maintenant. Elles viennent quand Elenchos est dans TestFlight (5.2) : tant qu'elles manquent toutes les trois, le serveur ne fait rien d'autre que servir une page qui les crée au hasard dans votre navigateur.

**Google** (`GOOGLE_ID_CLIENT`, `GOOGLE_SECRET_CLIENT`) : pas maintenant. Ils viennent avec 5.5, après 5.3 et avant l'envoi à Apple ; ses gestes sont écrits. Sans eux, Elenchos propose seulement la connexion avec Apple : TestFlight n'attend pas, mais l'envoi à Apple attend 5.5.

N'ajoutez rien d'autre. Ne touchez pas à `SCALINGO_POSTGRESQL_URL`, posé par Scalingo avec la base, et ne la copiez nulle part. **Ni `FIN_DU_TEST`, ni `COMPTE_PORTEUR`.** `COMPTE_PORTEUR` ne sert plus (D-075 ; et « Créer mon cercle », D-077, point 1, à ratifier). `FIN_DU_TEST` ne se pose que pour annoncer un arrêt d'Elenchos, au moins 31 jours avant, quand l'équipe vous en donne la ligne (D-077, point 7, à ratifier). Si vous les aviez déjà ajoutés, supprimez-les avant 5.1. `LIEN_APP_STORE`, l'adresse d'Elenchos dans l'App Store, viendra le jour de la sortie : l'équipe vous écrira la ligne.

---

## 4. Ce que vous nous écrivez (2 minutes)

Aucun de ces messages ne contient de secret.

**À la fin de la partie 3 (fait : l'équipe a l'adresse du serveur et les deux dates)**, dans la conversation :
> Application Scalingo : elenchos. Fin de l'essai Scalingo : [date]. Renouvellement Apple : [date], automatique [oui/non].

L'équipe en tire l'adresse du serveur, que l'application doit connaître, et vous préviendra une semaine avant chacune des deux dates.

**Le jour de la mise en ligne**, quand l'équipe vous dit que tout est relu :
> Allez-y.

Jusqu'à la sortie sur l'App Store, cet « allez-y » écrit le jour même suffit, à toute heure et tout jour (D-075). Sans lui, rien ne part. Celui du jour J vaut pour la mise en ligne (5.1), et pour la fabrication de votre application si elle part le même jour. Sinon, l'équipe vous redemande un « allez-y » le jour où elle la lance. Chaque nouvelle version, y compris un correctif après un échec, demande un nouvel « allez-y », et l'envoi à Apple pour l'App Store aussi.

**Quand vous avez fini 1.11 et la partie 2** :
> Partie 2 faite.

Ce message n'est pas un « allez-y » : il dit seulement que les secrets sont rangés. Si la fabrication part un autre jour que le jour J, l'équipe vous demande d'abord votre « allez-y » du jour.

---

## 5. La mise en ligne, puis les premiers soirs

### 5.1 Brancher la branche, puis deux minutes de vérifications (le jour J, mardi 22 décembre, 20 min, 0 €)
Dès que l'équipe vous écrit « Le code est sur mise-en-ligne » :
1. Ouvrez `https://dashboard.scalingo.com` en tapant l'adresse à la main, et connectez-vous (mot de passe, puis code à six chiffres). Application `elenchos`, onglet **Deploy** › **Configuration** : dépôt `ppcrepin/elenchos`, branche **`mise-en-ligne`**, **Automatic deployments** activé. Si un réglage « Review apps » (ou « Deploy review apps ») est proposé ▲, laissez-le **désactivé** : il créerait d'autres applications, facturées, à partir de code que personne n'a relu. Validez si l'écran le demande ▲. La page montre alors le dépôt et la branche `mise-en-ligne`. Si le dépôt ou la branche `mise-en-ligne` n'est pas proposé, ne choisissez rien d'autre, surtout pas `main` : arrêtez-vous et écrivez-nous ce que l'écran propose.
2. Regardez la liste des installations, toujours dans **Deploy** ▲. Si aucune ligne n'y apparaît au bout d'une minute, ouvrez **Manual deployment**, dans la colonne de gauche de **Deploy** : branche `mise-en-ligne`, puis le bouton **Trigger deployment** ▲ (son nom dans la documentation de Scalingo). Nous nous y attendons : d'après cette documentation, Scalingo n'installe de lui-même qu'au prochain envoi de l'équipe, pas au moment où vous branchez. Si vous ne trouvez ni la liste ni ce bouton, arrêtez-vous et écrivez-nous les mots des onglets que vous voyez dans **Deploy**.
3. Attendez la fin (quelques minutes).
   - Si l'installation échoue : copiez-nous son message d'erreur, rien d'autre, et arrêtez-vous.
   - Le signe de réussite : onglet **Logs** de l'application ▲, une ligne contient « mode preparation ». Le serveur attend ses trois clés (5.2).
   - Si vous ne trouvez pas cette ligne : ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer` (avec le nom choisi en 3.4). La page « Préparer le serveur » s'affiche : c'est le même signe. Ne touchez aucun bouton de cette page : elle sert en 5.2.
   - Le journal ne dit encore rien de vos réglages de 3.7 : sans ses clés, le serveur ne les relit pas. S'il en manque un, `RESPONSABLE…` compris, une ligne le dira en 5.2 (geste 6).
4. **Votre compte Apple sur l'iPhone (1 min) ▲.** Ouvrez **Réglages** et touchez votre nom, tout en haut. Si une ligne, en haut des Réglages ou sur la page de votre nom, dit que l'iPhone ou le compte est « géré par » une organisation, faites quand même le geste 5, puis écrivez-nous « 5.1 faite, compte géré », sans le nom de l'organisation : un compte géré peut refuser TestFlight ou « Continuer avec Apple » (5.3), et l'équipe doit le savoir avant. Sinon, rien à faire.
5. **Le Bloc-notes (1 min) ▲.** Sur votre PC, ouvrez le Bloc-notes (menu **Démarrer**, tapez « Bloc-notes ») : il peut rouvrir de lui-même un onglet de 3.7 que vous n'avez pas enregistré. Si un onglet contient une clé (un texte qui commence par « -----BEGIN PRIVATE KEY----- », ou une longue suite de signes), fermez cet onglet ; si le Bloc-notes pose la question, choisissez **Ne pas enregistrer**. Faites-le pour chacun, puis fermez le Bloc-notes. Si aucun onglet ne contient de clé, il n'y a rien à faire. C'est du ménage : vos clés restent dans votre gestionnaire.

Écrivez-nous : « 5.1 faite. »

Arrêtez-vous ici. Le serveur attend ses clés et ne fait rien d'autre. Vous ferez 5.2 quand l'équipe vous écrira « Elenchos est dans TestFlight ».

D'ici là, tant qu'Apple n'a pas donné son accord (1.9), ouvrez une fois le matin et une fois l'après-midi la page où vous avez fait la demande : App Store Connect › **Users and Access** › **Integrations** › **App Store Connect API**. L'accord est donné quand le bouton **Request Access** a laissé la place à **Generate API Key** ▲, ou quand un e-mail d'Apple vous le dit. Dès l'accord : 1.11, puis la partie 2, puis « Partie 2 faite » (partie 4). Sans réponse d'Apple 48 heures après votre demande, donc le mercredi 23 décembre au soir, écrivez-le-nous (partie 6).

### 5.2 Les trois clés du serveur (quand l'équipe vous écrit « Elenchos est dans TestFlight », 15 min, 0 €)

**Avant de commencer** : vous avez répondu à la question « Dix choix » du 22 décembre (D-077, D-079). Sinon, écrivez-nous.
Depuis 5.1, le serveur tourne sans ses trois clés : il ne fait rien d'autre que servir une page qui les crée au hasard **dans votre navigateur**. Elle n'envoie rien, ni à nous ni ailleurs, et ne garde rien. Faites-le dès que l'équipe vous écrit « Elenchos est dans TestFlight ». D'abord, `PREMIER_JOUR` : le message de l'équipe vous donne la date à écrire, déjà contrôlée avec les textes, si vous commencez 5.2 le jour même avant 16h30 ; sinon, écrivez-nous avant de commencer. Onglet **Environment**, écrivez-la à la place de l'ancienne et enregistrez, avant d'ajouter les clés : le redémarrage du geste 5 la prendra en compte. Puis enchaînez avec 5.3 sans attendre.
1. Sur votre ordinateur, ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer` (avec le nom choisi en 3.4). La page « Préparer le serveur » s'affiche. L'adresse seule, sans `/preparer`, affiche « Service indisponible. » : c'est normal à ce stade. Avant de toucher un bouton : si votre gestionnaire de mots de passe n'est que sur l'iPhone, ne vous envoyez pas les lignes du geste 2 par e-mail ni par message. Arrêtez-vous et écrivez-nous « gestionnaire sur iPhone seulement ».
2. Touchez **Créer les trois clés**, puis **Copier les trois lignes**.
3. Collez-les dans une nouvelle fiche de votre gestionnaire de mots de passe, « Elenchos serveur ».
4. Chez Scalingo, onglet **Environment** : ajoutez les trois lignes, en bloc ou une par une (le nom avant le « = », la valeur après) ▲. Enregistrez.
5. Redémarrez l'application : bouton **Restart** de l'application ▲. Le serveur ne lit ses réglages qu'en démarrant : enregistrer ne suffit pas (la documentation de Scalingo demande ce redémarrage après l'ajout d'un réglage). Si Scalingo vous propose lui-même de redémarrer, acceptez : cela revient au même.
6. Deux minutes plus tard, chez Scalingo, onglet **Logs** de l'application ▲ : la dernière ligne qui contient « demarrage » doit contenir **« pret »**. C'est le signe que le serveur a démarré avec ses clés. Si la dernière dit encore « mode preparation », le nouveau serveur n'a pas démarré : lisez les cas ci-dessous.
   - Deux lignes « reglages incomplets » sont normales : l'une nomme `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT` (tant que 5.5, Google, n'est pas faite), l'autre `LIEN_APP_STORE`. Si une ligne « reglages incomplets » nomme autre chose, par exemple `APPLE_CLE_MESSAGES`, le serveur tourne, mais sans la fonction de ce réglage : écrivez-nous ce nom, sans sa valeur. Pour les noms qui commencent par `RESPONSABLE`, voyez la puce suivante.
   - **Une ligne qui nomme `RESPONSABLE`, `RESPONSABLE_PRENOM` ou `RESPONSABLE_CONTACT`**, par exemple `{"evenement":"reglages","detail":"reglages incomplets","manquants":["RESPONSABLE_CONTACT"]}` : ce réglage manque, ou ne suit pas ses règles de 3.7. La ligne donne les noms, jamais vos valeurs. Le serveur tourne, mais sans ce réglage la carte d'accord (5.3) ou la page publique (geste 7) ne s'affiche pas. Onglet **Environment** : corrigez le réglage nommé comme en 3.7, enregistrez, redémarrez (geste 5). Après le redémarrage, cette ligne ne doit plus revenir. Si elle revient, écrivez-nous ses noms, sans les valeurs.
   - **Le cas auquel nous nous attendons : une ligne `{"evenement":"erreur","erreur":"42501"}`**, juste sous la ligne « migrations jouees », et aucune ligne « pret ». Elle peut se répéter ▲. Scalingo ne permet pas au serveur de créer ses rôles. Rien n'est perdu. Ne créez pas d'autres clés : les vôtres sont bonnes, le serveur s'est arrêté avant d'en retenir l'empreinte (encadré ci-dessous).
     1. Onglet **Environment** : ajoutez la ligne `MODE_ROLES=repli` (ce n'est pas un secret). Enregistrez.
     2. Redémarrez (geste 5).
     3. Onglet **Logs** : une ligne « roles » dit « repli », puis vient « pret ». C'est normal.
     4. Écrivez-nous : « 42501 : repli, puis pret. » Aucune capture du journal.

     Pour tout autre code qui suit « erreur », écrivez-nous ce code.
   - Allez à la partie 6 si la ligne « demarrage » dit « reglages incomplets » ou « pas de base », si une ligne dit « cles changees » ou « textes refuses », ou si rien ne vient au bout de dix minutes ; et ne créez pas d'autres clés.
   - Rechargée, la page « Préparer le serveur » ne doit plus s'afficher. Si elle s'affiche encore, c'est l'ancien serveur, sans clés, qui répond toujours ▲ : le nouveau n'a pas démarré. Ne créez pas d'autres clés, et regardez l'onglet **Logs**. Une page vide ou d'erreur ne prouve rien à elle seule : seule la ligne « pret » le prouve.
7. **La page publique (1 min).** Une fois « pret » vu, ouvrez `https://elenchos.osc-fr1.scalingo.io/confidentialite` (avec le nom choisi en 3.4). La page « Qui, durée, droits » doit s'afficher, avec votre prénom et votre adresse de contact. C'est la page qu'Apple ouvre pour la confidentialité et l'assistance : sans elle, Apple refuserait Elenchos. Si elle affiche « Service indisponible. », onglet **Environment**, vérifiez `RESPONSABLE`, `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` : présents, écrits comme en 3.7 (la ligne du geste 6 qui les nomme dit lequel). Corrigez, enregistrez, redémarrez (geste 5), puis rouvrez la page. Si elle reste indisponible, écrivez-le-nous.

Ne rechargez pas la page « Préparer le serveur » avant d'avoir tout collé : elle créerait d'autres clés.

> **`CLE_REPONSES` et `CLE_IDENTITES` ne changent jamais.** Sans elles, les réponses deviennent illisibles et les comptes introuvables. Gardez-en la copie. Si un jour la page « Préparer le serveur » s'affiche de nouveau, ne créez pas de nouvelles clés : écrivez-nous. Le serveur s'en protège aussi : il retient une empreinte de ces deux clés à son premier démarrage (une empreinte ne permet pas de retrouver la clé), et refuse de démarrer avec d'autres. Rien n'est alors perdu : il suffit de remettre les clés de votre fiche (partie 6).

### 5.3 Elenchos sur votre iPhone (juste après 5.2, 20 min, 0 €)
1. App Store : installez **TestFlight**, l'application gratuite d'Apple (vous pouvez le faire avant).
2. Votre iPhone est sur un compte Apple, celui de votre adresse professionnelle ; votre compte développeur est sur un autre, celui de votre adresse personnelle. TestFlight suit le compte des achats : Réglages › votre nom › **Contenu multimédia et achats** › **Se déconnecter** ▲, puis connectez-vous avec le compte développeur. Vos photos, vos messages et iCloud ne changent pas ▲. Si l'iPhone refuse, arrêtez-vous et écrivez-nous.
3. Un e-mail d'Apple arrive à l'adresse de votre compte développeur (1.10). Ouvrez-le sur l'iPhone : **View in TestFlight**, puis **Accepter** et **Installer** ▲. Il se peut aussi qu'Elenchos apparaisse directement dans TestFlight ▲ : touchez **Installer**.
4. Ouvrez Elenchos et touchez **Créer mon cercle**. Elenchos vous guide ▲ : la carte d'accord (lisez-la, puis acceptez), trois textes auxquels vous répondez, votre pseudo, votre compte avec **Continuer avec Apple** (confirmez par Face ID ou par votre code), puis le nom de votre cercle. Ne touchez pas « J'ai déjà un compte » : votre compte n'existe pas encore.
   « Continuer avec Apple » prend le compte Apple de l'iPhone (celui du haut des Réglages, donc celui de votre adresse professionnelle) : c'est à lui que votre compte Elenchos sera lié. Si la fenêtre d'Apple ne s'ouvre pas ou refuse, n'insistez pas : écrivez-nous ses mots. La phrase de l'écran « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école » vise un compte géré par un employeur : si 5.1 (geste 4) n'a rien montré, continuez.
5. Répondez au texte du jour qu'Elenchos vous montre ▲ : c'est celui de la première révélation commune, le lendemain à 18h (3.7). Si vous avez commencé 5.2 après 16h30 et qu'il n'est pas encore 18h, aucun texte n'est encore ouvert : Elenchos vous montre directement l'écran « En attendant 18h » ▲. Faites le geste 6, puis répondez au premier texte après 18h. S'il est déjà plus de 18h, répondez au premier texte, puis faites le geste 6. Dans les deux cas, sa révélation a lieu le surlendemain (3.7).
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

La première révélation commune a lieu le lendemain de 5.2 à 18h (le mercredi 23, si vous commencez 5.2 le mardi 22 avant 16h30), ou le surlendemain si vous l'avez commencée après 16h30 ; la deuxième, le jour suivant. Après ces deux révélations, et 5.5 faite, l'équipe vous propose l'envoi à Apple (D-075).

### 5.5 La connexion avec Google (après 5.3, avant l'envoi à Apple, 25 à 40 min, 0 €)
Elle ajoute **Continuer avec Google** sous **Continuer avec Apple**, pour vos proches qui préfèrent Google. Sans elle, Elenchos propose seulement Apple : TestFlight n'attend pas, mais l'envoi à Apple attend 5.5, puisque la première version prévoit Google (D-075, point 1) et que le relecteur d'Apple doit le voir. Une fois faite, le bouton apparaît de lui-même, sans nouvelle version de l'application : c'est le serveur qui dit à l'application quelles connexions proposer.

**Quand.** À tout moment après 5.2 et 5.3 : il faut que le serveur ait ses trois clés, et vous votre compte, pour la vérification de la fin. À faire avant l'envoi à Apple (D-075, point 1). Trois réserves :
- pas entre 17h30 et 18h30 : la vérification vous déconnecte quelques minutes, et le message du soir (5.4) doit trouver votre iPhone connecté ;
- si Elenchos est déjà en relecture chez Apple, écrivez-nous avant : un bouton Google qui échouerait pendant la relecture pourrait valoir un refus ;
- une fois Elenchos sur l'App Store, jamais de 15h à 19h ni le dimanche (règle 3).

**Ce que ça coûte : 0 €.** Google ne demande aucune carte pour cela : ni le projet, ni l'écran d'accord de Google, ni le client ne sont payants. **Si Google vous demande une carte, propose un « essai gratuit » ou parle de facturation : ne donnez rien, ne touchez pas ce bouton, et écrivez-nous** (D-063).

**À avoir sous la main** : votre ordinateur ; votre compte Google personnel, celui de votre adresse Gmail, pas un compte de travail ou d'école ; vos accès à Scalingo ; votre gestionnaire de mots de passe ; votre iPhone, avec Elenchos.

**Quel compte Google, avant le geste 1.** L'adresse d'assistance choisie au geste 3 peut se voir sur la page de Google que voient les joueurs ▲, et Google ne la propose que parmi les adresses du compte qui crée le projet ▲. Elle doit être celle de `RESPONSABLE_CONTACT` (3.7) : vous n'avez choisi de rendre publique qu'une seule adresse (D-076, point 4). Si c'est une adresse Gmail, connectez-vous à Google avec ce compte-là. Si ce n'est pas une adresse Gmail, arrêtez-vous et écrivez-nous avant de commencer : une seconde adresse à vous deviendrait publique.

> **Écrans de Google : tous de mémoire.** Nous n'en avons vu aucun, et Google renomme souvent ses menus : chaque mot de Google porte donc un ▲. Si l'écran dit autre chose, suivez-le s'il est clair ; sinon, arrêtez-vous et écrivez-nous. Les mots d'Elenchos, eux, sont ceux de l'application.

**Le projet (3 min)**
1. Sur votre ordinateur, tapez `https://console.cloud.google.com` et connectez-vous avec votre compte Google personnel. La première fois, Google demande votre pays et votre accord à ses conditions ▲ : acceptez. Si un bandeau propose un **essai gratuit** ▲ (des dollars offerts), ne le touchez pas : il demande une carte, et rien ici n'en a besoin.
2. En haut de la page, le sélecteur de projet ▲, puis **Nouveau projet** ▲. Nom : `elenchos`. **Emplacement** ▲ : laissez **Aucune organisation** ▲. **Créer** ▲. Choisissez ensuite `elenchos` dans le même sélecteur : son nom s'affiche en haut. Si un projet `elenchos` existe déjà (préparé en octobre pour le test de 18h), choisissez-le au lieu d'en créer un autre.

**L'écran d'accord de Google, ouvert à tous (10 min)**
C'est la page de Google que voit un joueur qui touche « Continuer avec Google ».

3. Menu ☰, en haut à gauche, puis **Google Auth Platform** ▲ (parfois **API et services** › **Écran de consentement OAuth** ▲), puis **Commencer** ▲ (« Get started ») :
   - **Informations sur l'application** ▲ : nom `Elenchos` ; **Adresse e-mail d'assistance utilisateur** ▲ : celle de `RESPONSABLE_CONTACT`, choisie dans la liste (voir sous ce geste). **Suivant** ▲.
   - **Audience** ▲ : **Externe** ▲ (« External »). **Interne** ▲ n'existe que pour les comptes d'entreprise. **Suivant** ▲.
   - **Coordonnées** ▲ : votre adresse e-mail. **Suivant** ▲.
   - Cochez votre accord au **Règlement sur les données utilisateur des services d'API Google** ▲. **Continuer** ▲, puis **Créer** ▲.

   Si la page montre un écran d'accord de Google déjà réglé (le projet d'octobre) au lieu de **Commencer** ▲ : menu **Marque** ▲ (« Branding »), nom `Elenchos`, adresse d'assistance : celle de `RESPONSABLE_CONTACT` ▲, enregistrez, puis passez au geste 4.

   L'adresse d'assistance peut se voir sur la page de Google, dans les informations sur l'application ▲. Choisissez celle de `RESPONSABLE_CONTACT` (3.7). Si elle n'est pas dans la liste, arrêtez-vous et écrivez-nous : une seconde adresse publique irait au-delà de ce que vous avez choisi (D-076, point 4).
4. Menu **Accès aux données** ▲ (« Data Access ») : **n'ajoutez rien**. Elenchos ne demande à Google que l'identifiant de votre compte, ni votre adresse ni votre nom (D-061), et cette demande-là n'a pas à être ajoutée ici. Menu **Marque** ▲ : **pas de logo** (Google examine un logo avant de le montrer ▲), et deux liens, sans lesquels Google grise **Publier l'application** (constaté par le porteur le 23 décembre) : **page d'accueil de l'application** ▲ `https://elenchos.osc-fr1.scalingo.io/` et **règles de confidentialité** ▲ `https://elenchos.osc-fr1.scalingo.io/confidentialite`. Laissez vide celui des conditions d'utilisation. Si Google demande un **domaine autorisé** ▲, écrivez `scalingo.io`.
5. Menu **Audience** ▲ : l'**état de publication** ▲ dit **Test** ▲ (« Testing »). Touchez **Publier l'application** ▲ (« Publish app »), puis **Confirmer** ▲. L'état devient **En production** ▲.
   - **Pourquoi** : en mode Test, seuls les comptes inscrits à la main peuvent entrer. Le relecteur d'Apple et vos proches seraient refusés.
   - **Pas de vérification par Google** pour cette seule demande d'identifiant, ni de limite de 100 personnes : d'après l'aide de Google (relevés du 13 octobre et du 21 décembre 2026), seules les demandes dites « sensibles » ou « restreintes » passent par là. Nous en sommes presque sûrs, sans avoir vu l'écran. Si Google parle quand même de vérification, ou propose d'**envoyer l'application pour validation** ▲ : n'envoyez rien, écrivez-nous ses mots.
   - **Ce que verront les joueurs** : sans vérification de la marque, la page de Google montre une adresse au lieu du nom « Elenchos » (aide de Google), sans doute `scalingo.io` ou celle de votre serveur ▲. C'est attendu. Le nom et le logo pourront venir avec le domaine elenchos.fr (D-075), par une vérification facultative qui vous sera présentée alors.

**Le client « Application Web » (5 min)**
Le client est la fiche qui laisse votre serveur parler à Google.

6. Menu **Clients** ▲, **Créer un client** ▲ :
   - **Type d'application** ▲ : **Application Web** ▲ (pas « iOS » : c'est votre serveur qui parle à Google) ;
   - **Nom** ▲ : `elenchos-serveur` (un nom pour vous, jamais montré aux joueurs) ;
   - **Origines JavaScript autorisées** ▲ : rien ;
   - **URI de redirection autorisés** ▲, **Ajouter un URI** ▲ : collez exactement

     `https://elenchos.osc-fr1.scalingo.io/connexion/google/retour`

     C'est votre `ADRESSE_PUBLIQUE` (3.7), suivie de `/connexion/google/retour`. Si vous avez pris un autre nom en 3.4, remplacez `elenchos` au début. Sans espace, sans « / » à la fin.
   - **Créer** ▲.

   Si Google refuse cette adresse, ou le domaine `scalingo.io` : arrêtez-vous et écrivez-nous ses mots. N'achetez aucun domaine : la question vous sera reposée d'abord (D-054, point 2).
7. Une fenêtre montre l'**ID client** ▲, qui finit par `.apps.googleusercontent.com`, et le **code secret du client** ▲. **Google ne remontre plus le code secret une fois cette fenêtre fermée** (aide de Google, depuis juin 2025). Gardez-la ouverte : ne touchez ni **OK** ▲ ni le téléchargement du fichier JSON ▲, et passez au geste 8 dans un nouvel onglet.

**Chez Scalingo (5 min)**

8. Nouvel onglet : tapez `https://dashboard.scalingo.com` à la main et connectez-vous (mot de passe, puis code à six chiffres). Application `elenchos`, onglet **Environment**. Ajoutez ces deux lignes, en bloc ou une par une (le nom avant le « = », la valeur après) ▲, en copiant chaque valeur depuis la fenêtre de Google :
   ```
   GOOGLE_ID_CLIENT=…l'ID client, qui finit par .apps.googleusercontent.com
   GOOGLE_SECRET_CLIENT=…le code secret du client
   ```
   Enregistrez. Rangez ensuite les deux valeurs dans une nouvelle fiche « Elenchos Google » de votre gestionnaire. Alors seulement, revenez à la fenêtre de Google et touchez **OK** ▲.
9. Redémarrez l'application : bouton **Restart** ▲, comme en 5.2, geste 5. Deux minutes plus tard, onglet **Logs** ▲ : la dernière ligne qui contient « demarrage » doit contenir « pret ». La ligne « reglages incomplets » qui nommait `GOOGLE_ID_CLIENT` et `GOOGLE_SECRET_CLIENT` ne revient plus ; celle qui nomme `LIEN_APP_STORE` reste jusqu'à la sortie, c'est normal. Si un nom `GOOGLE_…` revient, ce réglage manque ou son nom est mal écrit : corrigez-le, enregistrez, redémarrez.

**Sur votre iPhone, la vérification (5 min)**
Elle passe par « J'ai déjà un compte ». Elenchos ne trouvera aucun compte lié à votre compte Google, puisque le vôtre est lié à Apple (5.3). Ce refus est le signe attendu : Google, le serveur et l'application se sont parlé jusqu'au bout, sans rien créer. Ensuite, vous revenez par Apple.

10. Dans Elenchos : **Moi** › **Réglages** › **Me déconnecter**, puis **Me déconnecter** sous « Te déconnecter ? ». Rien n'est effacé. Elenchos revient à l'accueil.
11. Touchez **J'ai déjà un compte**. L'écran « Retrouver ton compte » montre **Se connecter avec Apple** et, en dessous, **Continuer avec Google**. Si ce bouton manque, fermez Elenchos tout à fait (dans la liste des applications ouvertes, glissez-la vers le haut ▲) et rouvrez-la. S'il manque encore : partie 6.
12. Touchez **Continuer avec Google**. La page de Google s'ouvre par-dessus Elenchos, sans question de l'iPhone avant ▲. Tapez votre adresse Gmail et votre mot de passe (l'iPhone peut les proposer ▲). Si Google demande une confirmation ou un code, donnez-le, à Google seulement. En haut, Google montre sans doute une adresse au lieu du nom « Elenchos » ▲ : c'est attendu (geste 5). Si une phrase dit que Google partagera votre nom, votre adresse e-mail ou votre photo, notez-la mot pour mot. Puis touchez **Continuer** ▲. Si la page affiche une erreur : partie 6.
13. La page se ferme. Elenchos dit : « Aucun compte Elenchos n'est lié à ce compte Google. Tu as peut-être utilisé une autre voie la première fois. […] » **C'est le signe attendu.** Ne touchez pas **Créer mon cercle**, juste en dessous : il ouvrirait un second compte.
14. Sur le même écran, touchez **Se connecter avec Apple** et confirmez par Face ID ou par votre code. Vous retrouvez votre cercle et vos réponses. Dans **Moi** › **Réglages**, la ligne **Connexion** dit « Apple », et l'interrupteur **Recevoir le message de 18h** est allumé : l'application rend l'abonnement d'elle-même à la reconnexion ▲. S'il est éteint, touchez-le.

Écrivez-nous :
> 5.5 faite. En haut de sa page, Google montre : [le nom ou l'adresse de site affiché à la place d'« Elenchos », pas votre adresse e-mail]. [La phrase sur ce que Google partage, s'il y en avait une.]

Ni l'ID client, ni le code secret, ni votre mot de passe ou un code de Google, ni une capture de la fenêtre du geste 7 ou de l'onglet **Environment**.

---

## 6. En cas de souci

**D'abord, rien d'urgent.** Arrêtez-vous là où vous êtes et écrivez-nous dans cette conversation, en une ligne : le numéro du geste (par exemple « 3.4 ») et les mots exacts de l'écran, sans secret. Une capture d'écran est bienvenue si elle ne montre aucun secret, ni aucune réponse dans Elenchos, ni l'onglet **Logs** de Scalingo (voir plus bas).

| Ce qui arrive | Ce que vous faites |
|---|---|
| Apple refuse l'accès, ou n'a pas répondu 48 heures après votre demande, donc le mercredi 23 décembre au soir (1.9) | Écrivez-le-nous : l'équipe passe à la signature à la main : ses gestes sont écrits dans `docs/etape-6/plan-b-signature.md` (environ 55 minutes, gratuits). Vous les faites quand elle vous écrit « on passe au plan B » (encadré de 1.9). |
| Le nom est pris chez Apple (1.8) ou chez Scalingo (3.4) | Prenez le nom proposé à côté, et dites-nous celui de Scalingo (partie 4). |
| L'installation échoue chez Scalingo (5.1) | Copiez-nous son message d'erreur, rien d'autre. |
| Chez Scalingo, le dépôt `ppcrepin/elenchos` ou la branche `mise-en-ligne` n'est pas proposé (5.1, geste 1) | Ne choisissez rien d'autre, jamais `main`. Écrivez-nous les mots de l'écran. |
| Vous commencez 5.2 plus tard que ne le prévoit le message de l'équipe (après 16h30, ou un autre jour) | Avant 5.2 : écrivez-nous ; l'équipe vous donne la nouvelle date de `PREMIER_JOUR` (3.7), la veille du jour de 5.2 si vous commencez avant 16h30, le jour même après. Puis continuez. Après 5.2 : n'y touchez plus, écrivez-nous. |
| La page « Préparer le serveur » ne s'affiche pas, ou le navigateur tourne sans fin (5.2, geste 1) | N'ajoutez aucun réglage. Écrivez-nous les mots exacts de l'écran et l'état de l'application dans le tableau de bord de Scalingo ▲. |
| Le serveur ne démarre pas (Scalingo le signale, ou Elenchos dit « Elenchos ne répond pas pour l'instant ») | Onglet **Logs** de l'application : sur la ligne qui contient « reglages incomplets », copiez-nous seulement les noms en majuscules. Sur toute ligne qui contient « erreur », copiez-nous aussi le code qui suit, par exemple `42501` (voir 5.2, geste 6). `LIEN_APP_STORE`, et les noms qui commencent par `GOOGLE_` tant que 5.5 n'est pas faite, y figurent : c'est normal. L'équipe peut vous demander d'ajouter une ligne, par exemple `MODE_ROLES=repli` : ce n'est pas un secret. |
| Le serveur ne démarre pas, et l'onglet **Logs** montre une ligne qui contient « cles changees » | Une des clés du serveur n'est plus celle du premier démarrage : le serveur refuse de démarrer pour ne rien perdre. Ne créez pas de nouvelles clés. Onglet **Environment**, remettez les trois lignes de votre fiche « Elenchos serveur », puis redémarrez (5.2, geste 5). Écrivez-nous le nom en majuscules qui suit « manquants » sur cette ligne, sans aucune valeur. |
| L'onglet **Logs** montre une ligne qui contient « textes refuses » | Copiez-nous seulement le code qui suit (par exemple `C31`). Le serveur tourne quand même, avec les textes qu'il avait déjà. |
| Elenchos dit « Aucun compte Elenchos n'est lié à ce compte Apple » (5.3) | Vous avez touché « J'ai déjà un compte ». Revenez en arrière et touchez **Créer mon cercle**. Si le message revient, écrivez-le-nous ; ne réessayez pas en boucle. |
| Pas de message à 18h05 (5.4) | Vérifiez : iPhone allumé, réseau, **Réglages › Notifications › Elenchos** autorisé. Regardez si l'application est en marche dans le tableau de bord de Scalingo ▲. Envoyez votre ligne du soir. **Ne redémarrez rien** sans nous en parler. Le soir manqué est ajouté. |
| Google demande une carte, propose un « essai gratuit » ou parle de facturation (5.5) | Ne donnez rien et ne touchez pas ce bouton : rien de 5.5 n'est payant. Écrivez-nous les mots de l'écran (D-063). |
| Google refuse l'adresse de retour ou le domaine `scalingo.io`, ou parle de vérification (5.5, gestes 5 et 6) | N'envoyez rien à Google et n'achetez aucun domaine. Écrivez-nous ses mots : la question du domaine vous sera reposée d'abord (D-054, point 2). |
| **Continuer avec Google** n'apparaît pas (5.5, geste 11) | Onglet **Logs** ▲ : si une ligne « reglages incomplets » nomme encore `GOOGLE_ID_CLIENT` ou `GOOGLE_SECRET_CLIENT`, corrigez ce réglage (5.5, geste 8), enregistrez, redémarrez. Sinon, fermez tout à fait Elenchos et rouvrez-la. Si le bouton manque encore, écrivez-nous. |
| La page de Google affiche « Accès bloqué » ▲, ou une autre erreur (5.5, geste 12) | Lisez la ligne « Erreur … » sous le titre ▲. `403 : access_denied` : l'écran d'accord de Google est encore en mode Test (5.5, geste 5 : menu **Audience** ▲, **Publier l'application** ▲). `400 : redirect_uri_mismatch` : l'adresse de retour du client est mal copiée (5.5, geste 6). `401 : invalid_client` : `GOOGLE_ID_CLIENT` est mal copié chez Scalingo (corrigez, enregistrez, redémarrez). Fermez la page de Google (**Annuler** ▲, en haut), attendez un quart d'heure (Google peut mettre quelques minutes à prendre un client neuf ou un changement en compte ▲), puis recommencez au geste 11. Autre code : écrivez-nous son code et ses mots. |
| Après la page de Google, Elenchos dit « La connexion à ton compte n'a pas abouti. Tu peux recommencer. » (5.5) | Le plus souvent, le code secret est mal copié : l'onglet **Logs** montre alors une ligne qui contient « jeton refuse ». Recopiez `GOOGLE_SECRET_CLIENT` depuis votre fiche « Elenchos Google », enregistrez, redémarrez, puis recommencez une fois au geste 11. Si ça revient, écrivez-nous « jeton refuse ». |
| Elenchos dit « Ce compte Google est celui de ton travail ou de ton école », ou « La connexion avec Google n'a pas abouti » (5.5) | Le premier : recommencez avec votre compte Gmail personnel. Le second : vous avez refusé sur la page de Google, ou Google a refusé ; recommencez une fois, puis écrivez-nous ses mots. |
| Le code secret de Google est perdu : la fenêtre du geste 7 s'est fermée trop tôt (5.5) | Pas grave. Console de Google, **Clients** ▲, `elenchos-serveur`, **Ajouter un code secret** ▲ ; mettez le nouveau dans `GOOGLE_SECRET_CLIENT`, enregistrez, redémarrez, puis supprimez l'ancien chez Google ▲. Si ce bouton n'existe pas, créez un autre client (geste 6) et remplacez les deux lignes. |
| Après la vérification, **Se connecter avec Apple** ne vous rend pas votre compte (5.5, geste 14) | Ne touchez pas **Créer mon cercle**. Votre compte n'est pas effacé : la déconnexion n'efface rien. Écrivez-nous les mots de l'écran. |
| Google ne marche toujours pas, et l'envoi à Apple approche | L'équipe vous pose la question avant l'envoi, par un QCM : attendre Google, ou sortir avec Apple seul et ajouter Google ensuite. Envoyer la 1.0 sans Google modifierait D-075, point 1 : c'est vous qui tranchez. Si vous choisissez Apple seul, vous retirez les deux lignes `GOOGLE_…` chez Scalingo, puis vous redémarrez : le bouton disparaît, et Elenchos propose Apple seul, comme avant 5.5. |
| Une clé ou un fichier .p8 est perdu | Pas grave : on révoque la clé (même page que sa création, **Revoke**), on en crée une autre, gratuitement, et vous la ressaisissez là où vivait l'ancienne (GitHub ou Scalingo). |
| Une clé a été montrée (envoyée, capturée, collée au mauvais endroit) | Même chose, tout de suite. Écrivez-nous « une clé a été exposée », sans sa valeur. |
| Un e-mail « Apple », « Google », « GitHub » ou « Scalingo » vous demande d'agir | Ne cliquez pas. Ouvrez le site à la main. |

Jusqu'à la sortie, ou jusqu'au premier lien d'invitation que vous envoyez à un proche, si vous en envoyez un avant (à votre père, pour Chrome), nous vous demandons parfois un mot du journal du serveur (onglet **Logs**) : il n'y a pas encore d'autres joueurs que vous et le relecteur d'Apple, et le journal ne contient que des mots d'une liste fermée. Ensuite, un vrai joueur peut entrer à tout moment. Vous lisez le journal vous-même, et vous ne nous écrivez que les mots que ce guide nomme, par exemple « pret », « mode preparation », « repli », « pas de base », « jeton refuse », un code comme `42501` ou `C31`, un nom de réglage en majuscules. Jamais une ligne entière, jamais une capture de l'onglet **Logs** (D-048 ; D-052, point 3).

**Ce que vous ne faites jamais :**
- nous envoyer une clé, un mot de passe, un code de connexion, de vérification ou de secours, le QR code de la double vérification (3.2), le code secret du client Google, le contenu d'un fichier .p8, ni une capture de l'onglet **Environment** de Scalingo, des secrets de GitHub ou d'un fichier .p8 ouvert ;
- nous envoyer une capture d'Elenchos qui montre une réponse, la vôtre ou celle d'un proche : cette conversation est tenue par une IA, et le jeu promet qu'aucune réponse ne va à une IA ;
- toucher **Stop free trial** chez Scalingo ;
- faire une sauvegarde manuelle de la base ;
- choisir la branche `main` chez Scalingo ;
- changer `CLE_REPONSES` ou `CLE_IDENTITES` ;
- une fois Elenchos sur l'App Store : changer un réglage ou redémarrer le serveur de 15h à 19h ou le dimanche (les heures reviennent à la sortie). Seule exception : une fuite, ou un soupçon de fuite, des données des joueurs se traite à toute heure (page « si les données fuient », qui vous a été remise le 23 décembre ; vous avez validé cette exception le même jour) ;
- sans nous en parler : rendre le dépôt GitHub privé (la fabrication deviendrait payante), supprimer l'application ou la base chez Scalingo (le jeu perdrait ses données).

---

## Ce qui n'est pas encore sûr

- **L'installation chez Scalingo** : d'après sa documentation, Scalingo installe de lui-même à chaque envoi de l'équipe sur `mise-en-ligne`, pas au moment où vous branchez. Le premier jour, le code y est déjà : vous lancez donc sans doute l'installation à la main (5.1, geste 2) ; les envois suivants partiront seuls. Jusqu'à la sortie, aucune vérification de GitHub ne la retient. Aucun écran de Scalingo n'a été vu.
- **La base chez Scalingo** : nous ne savons pas si Scalingo laisse le serveur créer ses rôles. S'il refuse, c'est le cas 42501 de 5.2, prévu et essayé. La répétition a tourné sur PostgreSQL 16 ; Scalingo donne la version 18, jugée sur la seule lecture du code.
- **Ce qui est déjà prouvé** : la fabrication pour le simulateur, sans signature, a réussi sur GitHub le 16 octobre 2026 (« App - simulateur », exécution n° 1) : le Swift compile et l'application s'ouvre. Ce qui reste à prouver, c'est la signature et l'envoi à Apple.
- **Chez Apple** : l'accord pour la clé de fabrication (1.9) ; le rôle **Admin** de cette clé, nécessaire d'après des développeurs, pas d'après Apple ; la fabrication sans Mac du premier coup.
- **Les écrans marqués ▲.**
- **Google (5.5)** : aucun écran de Google n'a été vu, et le serveur n'a encore jamais parlé au vrai Google (ses tests passent par un faux Google). Restent à voir : que Google accepte une adresse de retour chez Scalingo (s'il la refuse, la question du domaine vous est reposée, D-054, point 2) ; qu'il n'exige aucune vérification pour la seule demande d'identifiant (son aide le dit, lue le 21 décembre 2026 par ses résumés de recherche) ; ce que sa page montre aux joueurs à la place du nom ; que l'iPhone ouvre cette page sans question avant.
- **L'effacement après 12 mois sans ouverture**, promis dans « Qui, durée, droits », n'est pas encore construit : à construire avant le 22 décembre 2027 (D-077, point 7, à ratifier).
- **Le redémarrage chez Scalingo** (règle 3, 5.2) : sa documentation dit que les réglages sont donnés au serveur quand il démarre, et demande de redémarrer l'application après l'ajout d'un réglage (pages « Environment Variables », mise à jour le 20 mars 2026, et « Access Your Database », le 9 février 2026, relues le 16 octobre 2026). Elle ne dit pas si son tableau de bord propose ou fait lui-même ce redémarrage. D'où le redémarrage à la main, sans risque s'il était déjà fait.
- **Le serveur, page des trois clés comprise (5.2), n'a encore jamais tourné chez Scalingo, ni écrit au vrai service d'Apple** : il a passé ses tests sur les machines de l'équipe. C'est précisément ce que les premiers soirs vérifient.

---

## Ce qui a changé depuis la première version

*Pour mémoire.* Première version du 16 octobre 2026, relue par le Vérificateur ; corrigée le 21 décembre 2026 au soir d'après les relectures finales et la répétition de l'installation. Nouvel ordre : le jour J (la mise en ligne, prévue le mardi 22 décembre), votre « allez-y », puis 5.1 seulement ; les trois clés du serveur (5.2) attendent qu'Elenchos soit dans TestFlight (D-077, point 4, à ratifier). Jusqu'à la sortie sur l'App Store, il n'y a plus d'heures interdites ni de feu vert la veille : votre « allez-y » écrit, le jour même, suffit. Pas de `FIN_DU_TEST` à l'installation (il ne sert qu'à annoncer un arrêt, D-077, point 7), et plus de `COMPTE_PORTEUR` : vous entrez dans le jeu par « Créer mon cercle » (D-077, point 1, à ratifier). `PREMIER_JOUR` : l'équipe vous en donne la date juste avant 5.2 (3.7), pour que vous répondiez au premier texte dès votre entrée.

Ajouté tard le 21 décembre 2026 : 5.5, la connexion avec Google (Back-end, d'après le code du serveur et de l'application, et les gestes Google du test de 18h, mis à jour), à faire après 5.3 et avant l'envoi à Apple ; 3.7 et la partie 6 y renvoient. Relue par Cohérence (compatible avec réserves) et par le Vérificateur (OK avec corrections) le 22 décembre 2026 ; corrections appliquées : 5.5 se fait avant l'envoi à Apple, et l'envoyer sans Google serait votre décision, par un QCM (D-075, point 1) ; l'adresse d'assistance de Google est celle de `RESPONSABLE_CONTACT` (D-076, point 4) ; les erreurs de Google se lisent sur une seule ligne de la partie 6 ; 25 à 40 min au lieu de 25.

Le 22 décembre 2026, d'après l'avis de Juridique sur vos proches dans TestFlight (`docs/etape-6/rapports/testflight-proches-juridique.md`, 1.4) : du journal du serveur, plus aucune capture ni ligne entière, seulement des mots recopiés (règles 1 et 2 ; 5.2, geste 6, cas `42501` ; partie 6, en tête et dernier paragraphe), et la limite passe de « jusqu'à la sortie » à « jusqu'à la sortie, ou jusqu'à votre première invitation d'un proche par TestFlight si vous en invitez avant » : adapté de l'avis de Juridique, pour valoir aussi si vous répondez « Non » à la question 3 du 22 décembre.

Le 23 décembre 2026, après votre choix : vos proches sur iPhone attendent l'App Store, sans TestFlight (D-098, point 1). La limite de la partie 6, dernier paragraphe, devient « jusqu'à la sortie, ou jusqu'au premier lien d'invitation que vous envoyez à un proche, si vous en envoyez un avant (à votre père, pour Chrome) ». C'est l'envoi du lien qui compte, pas l'entrée de votre père : dès l'envoi, il peut entrer à tout moment (avis de Juridique, `docs/etape-6/rapports/juridique-apres-d098.md`).

Le 23 décembre 2026 au soir, après votre réponse sur les fuites (D-101, point 1, qui ratifie D-078) : 3.6, geste 2, et la liste « Ce que vous ne faites jamais » disent que la page vous a été remise et que vous avez validé ses exceptions. Non relu.
