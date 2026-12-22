# Si les données fuient

*Pour vous seul. Juridique, avec Back-end, 22 décembre 2026 (promis par D-066). À lire une fois au calme avant la première invitation d'un proche. Juridique n'est pas avocat. ▲ : non vérifié (écran ou page non vus). À relire par Cohérence et le Vérificateur.*

**En bref** : notez l'heure, coupez le jeu, reprenez vos comptes, changez ce qui a fui, notifiez la CNIL sous 72 heures, prévenez les joueurs. Ne nous envoyez jamais ni clé, ni capture, ni ligne de journal.

---

## 1. Comment vous l'apprenez

- **Un e-mail de Scalingo, GitHub ou Apple** : une connexion inconnue, une clé ou un utilisateur créé sans vous, un secret repéré dans le dépôt ▲, un incident chez Scalingo (il doit vous prévenir : RGPD, art. 33.2). Ne cliquez pas : tapez l'adresse du site. Un tel e-mail peut être lui-même un piège.
- **Un joueur** : il voit les réponses d'un autre cercle, ou reçoit un message bizarre d'Elenchos. Un bug qui montre des réponses hors de leur cercle est une fuite.
- **La presse**, ou quelqu'un qui dit avoir les données, avec ou sans demande d'argent.
- **Un signe chez Scalingo** : une installation sans votre « allez-y » (**Deploy**), un collaborateur inconnu, une sauvegarde manuelle, un réglage changé (**Environment**), « reglages refuses » ou « cles changees » dans **Logs**, une facture qui grimpe.
- **Vous-même** : une clé montrée par erreur (guide `pas-a-pas-etape1.md`, partie 6).

**Notez l'heure** : les 72 heures partent du moment où vous l'apprenez (art. 33.1).

## 2. La première heure, dans l'ordre

Une fuite passe avant la règle des heures : ces gestes se font aussi de 15h à 19h et le dimanche.

1. **Ouvrez une note datée, chez vous** : ni dans le dépôt, qui est public, ni chez nous. L'heure, ce que vous avez vu, puis chaque geste et son heure. C'est le registre (partie 3). Dites-nous les faits sans nom ni pseudo : l'équipe vous aide à écrire.
2. **Vérifiez sans cliquer** : `dashboard.scalingo.com`, `github.com`, `developer.apple.com`, tapés à la main. Si c'est confirmé, ou si le doute reste : continuez.
3. **Coupez le jeu** : Scalingo › `elenchos` › **Resources** › **Containers** ▲ : `web` à **0** ▲.
   - Les joueurs lisent « Elenchos ne répond pas pour l'instant. » Ni message de 18h, ni ménage, ni « Tout effacer ». Rien n'est effacé, rien ne se paie en plus.
   - On rouvre à 1 conteneur, même taille, avec l'équipe, une fois le trou fermé.
   - **Il n'existe aucun mode maintenance.** `MODE_ROLES` ne sert qu'à la base. Le mode préparation n'est pas une coupure : il faut retirer les trois clés du serveur, au risque de les perdre.
4. **Coupez l'installation automatique** si GitHub est en doute, ou si l'origine est inconnue : **Deploy** › **Configuration** › **Automatic deployments** désactivé ▲. Sinon, un code poussé par un intrus sur `mise-en-ligne` s'installerait. Rien ne casse pour les joueurs.
5. **Reprenez vos comptes** : mot de passe neuf, double vérification, puis retirez tout ce que vous ne connaissez pas. Rien ne casse pour les joueurs.
   - Scalingo : jetons d'API, collaborateurs de l'application ▲.
   - GitHub : sessions, jetons personnels, clés SSH, applications, collaborateurs du dépôt ▲. L'équipe passe par une application GitHub ▲ : la retirer l'empêche de pousser.
   - Apple : `account.apple.com`, appareils et numéros de confiance ▲ ; App Store Connect › **Users and Access**. Le nouveau mot de passe arrête `ENVOI_MOT_DE_PASSE` (plan B seulement).
6. **Changez ce qui a pu fuir**, selon le tableau. Chez Scalingo, un changement compte au redémarrage (**Restart** ▲), ou à la réouverture si le jeu est coupé.

| Ce qui a pu fuir | Comment | Ce qui casse |
|---|---|---|
| Le mot de passe de la base (dans `SCALINGO_POSTGRESQL_URL`) | Par le support de Scalingo : l'utilisateur créé avec la base ne se change pas au tableau de bord ▲. Si la base est ouverte à Internet (**Settings** › **Internet Access** ▲), fermez cet accès. | Un redémarrage. Si le journal dit « pas de base », écrivez-nous ces mots. |
| `APPLE_CLE_MESSAGES`, `APPLE_ID_CLE_MESSAGES` | `developer.apple.com` › **Keys** › **Revoke**, puis une clé neuve (guide 1.4) | Pas de message de 18h avant la clé neuve. |
| `APPLE_CLE_CONNEXION`, `APPLE_ID_CLE_CONNEXION` | Même chemin (guide 1.5) | « Tout effacer » ne retire plus Elenchos du compte Apple. La connexion avec Apple marche. |
| `ASC_CLE_P8`, `ASC_CLE_ID` (chez GitHub) | App Store Connect › **Integrations** › **App Store Connect API** › **Revoke** ▲, une clé neuve (guide 1.11), puis **Update** | Plus de fabrication avant le remplacement. |
| Plan B : `SIGNATURE_P12`, `SIGNATURE_P12_MOT_DE_PASSE`, `ENVOI_MOT_DE_PASSE` | Le mot de passe pour app : révoqué sur `account.apple.com`. Le certificat : avec l'équipe, jamais seul | Plus de fabrication. L'application installée continue ▲. |
| `GOOGLE_SECRET_CLIENT` | Console de Google : un secret neuf, puis l'ancien supprimé (guide, partie 6) | « Continuer avec Google » échoue avant le neuf. |
| `SECRET_SESSION` | La seule clé du serveur qui se change. Écrivez-nous « changer SECRET_SESSION » : l'équipe vous donne une ligne qui la tire sur votre PC, sans nous la montrer (`/preparer` n'en tire pas une seule). Jeu coupé, rien ne presse. | Tout le monde se reconnecte avec Apple ou Google, sans rien perdre. Les liens d'invitation et le lien du relecteur d'Apple sont à refaire. Le message de 18h continue. Évitez le dimanche de 18h à 18h10 : un titre tiré au sort pourrait changer. |
| `CLE_REPONSES`, `CLE_IDENTITES` | **Jamais changées** : le serveur refuserait de démarrer, sinon les réponses seraient illisibles et les comptes introuvables. Sans la base, elles n'ouvrent rien. | Si la base est partie avec `CLE_REPONSES`, les réponses sont lisibles : dites-le à la CNIL et aux joueurs. |

À laisser tels quels, ce ne sont pas des secrets : `RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT`, `ADRESSE_PUBLIQUE`, `PREMIER_JOUR`, `APPLE_ID_EQUIPE`, `APPLE_ID_APPLICATION`. N'ajoutez jamais `FIN_DU_TEST` : il annoncerait un arrêt du jeu.

## 3. Sous 72 heures : la CNIL (RGPD, art. 33)

- **C'est vous qui notifiez**, comme responsable, par le seul service en ligne de la CNIL, gratuit. On y entre par la page « Notifier une violation de données personnelles » de `cnil.fr` ▲ : vue dans une recherche, site bloqué ici. Le formulaire est, de mémoire, sur `notifications.cnil.fr` ▲.
- **Quand** : dès qu'une donnée de joueur a pu être vue, copiée, changée ou perdue sans droit, bug compris. Dans le doute, notifiez. Le registre seul suffit pour une clé montrée, révoquée dans l'heure, sans aucun signe d'usage.
- **Le contenu** (art. 33.3) :
  1. ce qui s'est passé, et depuis quand ; combien de joueurs, à peu près (testeurs, ou téléchargements d'App Store Connect) ; quelles données. Ce sont les réponses chiffrées (dites si `CLE_REPONSES` est partie aussi), les pseudos, les cercles et leurs membres, les devinettes, les titres, les tempéraments, les Pas de Côté, les empreintes d'identifiants, les adresses du message de 18h. Peut-être des 15 à 17 ans (D-076). Ni nom, ni e-mail, ni téléphone (P-01, P-03) ;
  2. un contact : vous, à l'adresse de `RESPONSABLE_CONTACT` ;
  3. les conséquences probables : des opinions politiques, sous des pseudos, connues hors du cercle, en pleine campagne ;
  4. vos mesures : celles de votre note.
- **En plusieurs fois** (art. 33.4) : d'abord ce que vous savez, ensuite le reste. Après 72 heures, la notification dit pourquoi (art. 33.1).
- **Le registre** (art. 33.5) : votre note, avec chaque violation, ses effets, les mesures. J'y mets aussi un doute écarté, avec sa raison. La lettre de l'article ne l'exige pas, mais cela montre que rien n'a été tu.

## 4. Dans les meilleurs délais : les joueurs (art. 34)

**On prévient toujours.** Ce sont des opinions politiques : on suppose le risque élevé (art. 34.1). Le chiffrement dispenserait de prévenir si seule une base chiffrée était partie, sans sa clé (art. 34.3.a). Mais les pseudos, les cercles, les verdicts, les tempéraments et les Pas de Côté y sont en clair.

**Le message**, à adapter (art. 34.2), sans jamais écrire « tes données sont en sécurité » :

> **Elenchos : un incident touche tes données.**
> Le {date}, {ce qui s'est passé, en une phrase : par exemple, quelqu'un a copié la base du jeu}. Je l'ai découvert le {date}.
> Ce qui est touché : {par exemple, ton pseudo, tes cercles et leurs membres, tes devinettes, tes titres}. {Tes réponses sont chiffrées, et leur clé n'a pas été prise. / Tes réponses ont pu être lues.} Le jeu ne garde ni ton nom, ni ton e-mail, ni ton numéro.
> Pour toi, cela veut dire que quelqu'un hors de ton cercle pourrait connaître tes réponses aux textes de l'Assemblée, donc tes opinions politiques, sous ton pseudo.
> Ce que j'ai fait : {couper le jeu, changer les mots de passe et les clés, prévenir la CNIL le {date}}.
> Ce que tu peux faire : Elenchos ne te demandera jamais ton mot de passe ; un message qui le demande est un piège. « Tout effacer » (Moi › Réglages) efface ce que garde le jeu, pas la copie déjà prise. Une question : {contact}. Tu peux aussi te plaindre à la CNIL (cnil.fr).
> {prenom}, qui publie Elenchos

**Par où.** Le jeu ne garde aucune adresse (D-075 ; D-077, point 7), et l'application n'affiche aucun avis venu du serveur. Dans l'ordre :
1. ceux que vous connaissez : un message privé, comme pour le lien de TestFlight ;
2. tous, à la réouverture : l'équipe ajoute au serveur une page sur le site du jeu, et un message de 18h exceptionnel qui y renvoie. Pas de nouvelle version de l'application : votre « allez-y » suffit. Ce message n'atteint que ceux qui ont accepté le message de 18h ;
3. les autres : une communication publique (art. 34.3.c), par cette page et par le texte promotionnel de la fiche App Store, qui se change sans nouvelle version ▲.

## 5. Qui d'autre

| Qui | Pourquoi | Coût |
|---|---|---|
| Scalingo, par le support du tableau de bord ▲ | Ce qu'il voit ; garder ses journaux d'un an (D-055) ; changer le mot de passe de la base | Gratuit ▲ |
| Apple, `developer.apple.com/contact` ▲ | Votre compte ou une clé .p8 touchés. Ce que son contrat exige n'a pas pu être vérifié ▲. Apple peut fermer un compte dont un intrus se sert : qu'il l'apprenne par vous. | Gratuit |
| GitHub, par son support ▲ | Votre compte touché | Gratuit |
| Police ou gendarmerie | Une plainte, si quelqu'un est entré ou vous fait chanter | Gratuit |
| Un avocat en données personnelles | Relire la notification et le message ; vous défendre | Payant, sur devis, sans montant connu de l'équipe. Vous aviez écarté ces frais (D-056, D-075) : en cas de vraie fuite, la question vous sera reposée. Aucune dépense sans votre accord écrit (D-063). |

## 6. Ce que vous ne faites jamais

- **Effacer une trace** : ni journaux, ni e-mails reçus, ni l'application ou la base chez Scalingo, ni « Tout effacer » sur votre compte, ni une sauvegarde restaurée sans l'équipe.
- **Payer une rançon**, ni répondre au maître chanteur : gardez son message pour la plainte.
- **Parler en public avant d'avoir notifié la CNIL** : ni publication, ni déclaration. À la presse : « je vous répondrai dès que possible ».
- **Rassurer à tort** : jamais « tes données sont en sécurité », jamais « rien de grave » avant de savoir.
- **Nous envoyer** une clé, une capture de **Logs** ou d'**Environment**, une ligne de journal entière. Seulement les mots que le guide nomme : « pret », un code comme `42501`, un nom de réglage (D-048 ; D-052, point 3).
- **Créer des clés** sur `/preparer`, ou changer `CLE_REPONSES` ou `CLE_IDENTITES`.
- **Accepter une offre d'aide** arrivée d'elle-même après la fuite.

---

## Pour l'équipe

**Ce qui manque.** Juridique recommande le premier point avant l'envoi à Apple, sans en faire un blocage.
- **Un avis aux joueurs**, réglable chez Scalingo (par exemple `AVIS_AUX_JOUEURS`), affiché à l'ouverture et porté par le message de 18h, sans nouvelle version. Aujourd'hui, ce message est une liste fermée de six textes (P-05), et les écrans sont dans l'application.
- **Un mode maintenance** (par exemple `MODE_MAINTENANCE`) : « fermé pour un incident », sans toucher la base, avec l'avis. La seule coupure actuelle, 0 conteneur, ne dit rien aux joueurs.
- **Une seule clé neuve** : un moyen, pour le porteur seul, de tirer `SECRET_SESSION`. `/preparer` tire les trois clés ensemble, et seulement quand toutes manquent.
- **Un outil de rechiffrement**, pour pouvoir changer un jour `CLE_REPONSES` et `CLE_IDENTITES`.

**Décisions antérieures touchées** (propositions, à ratifier) :
- pour une fuite seulement, couper et changer les clés à toute heure : exception à D-043, point 2 (de retour à la sortie, D-075, point 2) et à la liste « jamais » du guide, partie 6 ;
- un message de 18h exceptionnel : exception au message unique (§2 ; texte fixé par D-014 ; liste fermée P-05), imposée par l'art. 34 ;
- 0 conteneur pour couper : exception au guide, 3.6.

Appliquées sans changement : D-048 et D-052, point 3 ; D-063 ; D-076, points 2 et 4 (le contact n'est écrit nulle part) ; D-077, point 7. D-056 et D-075 tiennent (pas de frais d'avocat) : la question revient en cas de vraie fuite.

**Limites.**
- Confiance élevée sur les articles 33 et 34 : cités de mémoire, textes stables depuis 2018.
- Non vérifié ▲ :
  - l'adresse du service de la CNIL (`cnil.fr` bloqué ici) ;
  - les écrans de Scalingo, et l'utilisateur protégé de la base (résumé d'une recherche, page non ouverte) ;
  - ce qu'exige le contrat d'Apple ;
  - l'effet d'un certificat révoqué ;
  - le texte promotionnel de l'App Store ;
  - l'application GitHub de l'équipe.
- Jamais essayé : couper à 0 conteneur, puis rouvrir.
- À tester avec de vraies personnes : le message aux joueurs est-il compris, sans affoler ni rassurer à tort ?
