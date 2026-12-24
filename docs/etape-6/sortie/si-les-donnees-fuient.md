# Si les données fuient

*Pour vous seul. Juridique, avec Back-end, 22 décembre 2026 (promis par D-066). À lire une fois au calme avant votre première invitation d'un proche (5.6), et en tout cas avant l'envoi à l'App Store. D-066 promettait une demi-page : la partie 2 est la page d'urgence, le reste sert de référence. Juridique n'est pas avocat. ▲ : non vérifié (écran ou page non vus). Partie 2 mise à jour le 23 décembre, pour la coupure par le lien. Mise à jour le 24 décembre (la clé des sessions changée : rouvrir sans supprimer les sessions ; la clé de la version Chrome).*

*Codes déplacés à la fin le 24 décembre ; fond inchangé ; à relire par le Vérificateur.*

**En bref** : notez l'heure, coupez le jeu par le lien de votre e-mail « Couper Elenchos » (sans lien : `web` à 0, avec l'équipe), reprenez vos comptes, changez ce qui a fui, notifiez la CNIL sous 72 heures, prévenez les joueurs. Ne nous envoyez jamais ni clé, ni capture, ni ligne de journal.

---

## 1. Comment vous l'apprenez

- **Un e-mail de Scalingo, GitHub ou Apple** : connexion inconnue, clé créée sans vous, secret repéré dans le dépôt ▲, incident chez Scalingo (il doit vous prévenir, art. 33.2). L'e-mail peut être un piège : ne cliquez pas.
- **Un joueur** voit les réponses d'un autre cercle, même par un bug, ou reçoit un message bizarre d'Elenchos.
- **La presse**, ou quelqu'un qui dit avoir les données.
- **Un signe chez Scalingo** : installation sans votre « allez-y » (**Deploy**), collaborateur inconnu, sauvegarde manuelle, réglage changé (**Environment**), « reglages refuses » ou « cles changees » dans **Logs**, facture qui grimpe.
- **Vous-même** : une clé montrée par erreur.

**Notez l'heure** : les 72 heures partent du moment où vous l'apprenez (art. 33.1).

## 2. La première heure, dans l'ordre

**Arbitré par l'équipe, ratifié par vous le 23 décembre** : une fuite passe avant la règle des heures (rien de 15h à 19h ni le dimanche ; elle revient à la sortie, ou dès votre première invitation d'un proche si vous avez répondu « Oui, et les heures reviennent »). Ces gestes se font à toute heure, malgré les listes « jamais » du guide et du pas-à-pas App Store. Même pendant une relecture d'Apple : couper ou changer un réglage peut alors faire refuser Elenchos, mais les joueurs passent d'abord.

1. **Ouvrez une note datée, chez vous** : ni dans le dépôt, qui est public, ni chez nous. L'heure, ce que vous avez vu, puis chaque geste et son heure. C'est le registre (partie 3). Dites-nous les faits sans nom ni pseudo : l'équipe vous aide à écrire.
2. **Vérifiez sans cliquer** : `dashboard.scalingo.com`, `github.com`, `developer.apple.com`, tapés à la main. Si c'est confirmé, ou si le doute reste : continuez.
3. **Coupez le jeu par le lien.** Ouvrez votre e-mail « Couper Elenchos » ; s'il y en a plusieurs, le plus récent. Touchez le lien. La page dit d'abord « Un instant… ». Touchez ensuite « Couper le jeu maintenant ». Sur l'iPhone comme sur le PC. La page dit alors « Le jeu est coupé depuis » et l'heure. Si elle dit « Ce lien n'a pas marché. », touchez de nouveau le lien ; si elle le redit, passez au second geste, plus bas.
   - Ce lien, vous l'avez fabriqué avec le guide « Le lien pour couper le jeu ». Si vous ne l'avez pas, le second geste ci-dessous est le seul.
   - Les joueurs lisent « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » Ni message de 18h, ni ménage, ni « Tout effacer ». Rien n'est effacé, rien ne se paie en plus. Les pages d'information restent en ligne.
   - Ce qui avait déjà commencé à l'instant du geste va au bout, en quelques secondes d'ordinaire : quelques messages de 18h en train de partir, une demande d'un joueur, un ménage. Rien de neuf ne commence après.
   - Le jeu reste coupé, même si Scalingo redémarre le serveur.
   - **Le second geste, avec l'équipe en direct** : si Scalingo ou le serveur lui-même sont en cause (votre compte Scalingo, l'adresse de la base, une installation que vous n'avez pas faite), si la page dit encore « Ce lien n'a pas marché. » après un second toucher du lien, ou si vous n'avez pas encore de lien. Scalingo › `elenchos` › **Resources** › **Containers** ▲ : `web` à **0** ▲ (exception au guide, qui dit de ne pas toucher aux conteneurs). Le lien coupe le jeu, pas la base : si l'adresse de la base ou votre compte Scalingo ont pu fuir, faites d'abord le geste 5 pour Scalingo, puis la première ligne du tableau.
   - On rouvre avec l'équipe, une fois la cause de la fuite réparée : « Rouvrir le jeu », puis « Oui, rouvrir le jeu », sur la même page ; ou 1 conteneur, même taille, si l'on est passé par Scalingo. Rouvert avant 18h30, le message de 18h du jour part encore.
   - **Il n'y a que ces deux coupures : le lien, puis 0 conteneur.** `MODE_ROLES` ne sert qu'à la base. Le mode préparation n'est pas une coupure : il demanderait de retirer les trois clés du serveur, au risque de les perdre. Ne le faites pas.
4. **Coupez l'installation automatique** si GitHub est en doute, ou si l'origine est inconnue : **Deploy** › **Configuration** › **Automatic deployments** désactivé ▲. Sinon, un code poussé par un intrus sur `mise-en-ligne` s'installerait. Rien ne casse pour les joueurs.
5. **Reprenez vos comptes** : mot de passe neuf, double vérification, puis, pour chaque chose inconnue, notez d'abord son nom et sa date dans votre note (une capture gardée chez vous, jamais envoyée), ensuite retirez-la. Rien ne casse pour les joueurs.
   - Scalingo : jetons d'API, collaborateurs de l'application ▲.
   - GitHub : sessions, jetons personnels, clés SSH, applications, collaborateurs du dépôt ▲. L'équipe passe par une application GitHub ▲ : ne la retirez pas sans nous le dire, sans elle l'équipe ne peut plus pousser.
   - Apple : `account.apple.com`, appareils et numéros de confiance ▲ ; App Store Connect › **Users and Access**. Le nouveau mot de passe arrête `ENVOI_MOT_DE_PASSE` (plan B seulement) ▲.
6. **Changez ce qui a pu fuir**, selon le tableau. Chez Scalingo, un changement compte au redémarrage (**Restart** ▲), ou à la réouverture si le jeu est à 0 conteneur. Coupé par le lien, le jeu reste coupé après ce redémarrage. Seule exception à « toute heure » : `SECRET_SESSION`, qui suit les heures de sa ligne.

| Ce qui a pu fuir | Comment | Ce qui casse |
|---|---|---|
| Le mot de passe de la base (dans `SCALINGO_POSTGRESQL_URL`) | Par le support de Scalingo : l'utilisateur créé avec la base ne se change pas au tableau de bord ▲. Si la base est ouverte à Internet (**Settings** › **Internet Access** ▲), fermez cet accès. | Un redémarrage. Si le journal dit « pas de base », ou « erreur » suivi d'un code, écrivez-nous ces mots ou ce code. |
| `APPLE_CLE_MESSAGES`, `APPLE_ID_CLE_MESSAGES` | `developer.apple.com/account` › **Certificates, Identifiers & Profiles** › **Keys** › **Revoke**, puis une clé neuve (guide 1.4) | Pas de message de 18h avant la clé neuve. |
| `APPLE_CLE_CONNEXION`, `APPLE_ID_CLE_CONNEXION` | Même chemin (guide 1.5) | « Tout effacer » ne retire plus Elenchos du compte Apple. La connexion avec Apple marche. |
| `ASC_CLE_P8`, `ASC_CLE_ID` (chez GitHub) | App Store Connect › **Users and Access** › **Integrations** › **App Store Connect API**, onglet **Team Keys** › **Revoke** ▲, une clé neuve (guide 1.11), puis **Update** | Plus de fabrication avant le remplacement. |
| Plan B : `SIGNATURE_P12`, `SIGNATURE_P12_MOT_DE_PASSE`, `ENVOI_MOT_DE_PASSE` | Le mot de passe pour app : révoqué sur `account.apple.com`. Le certificat : avec l'équipe, jamais seul | Plus de fabrication. L'application installée continue ▲. |
| `GOOGLE_SECRET_CLIENT` | Console de Google : un secret neuf, puis l'ancien supprimé (guide, partie 6) | « Continuer avec Google » échoue avant le neuf. |
| `VAPID_CLE_PRIVEE`, avec `VAPID_CLE_PUBLIQUE` | Seule, elle n'ouvre rien. Avec la base, elle permet d'envoyer un faux message « Elenchos » aux joueurs de Chrome. Chez Scalingo, **Environment** ▲ : supprimez les deux réglages `VAPID_…`, puis **Restart** ▲. Suivez ensuite le guide « Allumer la version navigateur » : le presse-papiers (« Avant de commencer », point 4), puis les étapes 2 à 4 et l'étape 6. Deux clés neuves sur `/preparer-message`, jamais sur `/preparer`. C'est l'exception à son « Ne créez pas d'autres clés », et à sa liste « jamais », qui dit de ne pas supprimer ces clés. Remplacez l'ancien fichier `elenchos-message-navigateur.txt`, et sa copie sur la clé USB. À 0 conteneur, ces étapes attendent la réouverture. | Pas de message de 18h dans Chrome avant les clés neuves. Ensuite, chaque joueur de Chrome le retrouve dès qu'il rouvre le jeu, sans rien toucher. Si `SECRET_SESSION` a changé en même temps, il doit d'abord se reconnecter avec Google ; le message revient ensuite tout seul. Jusque-là, qui a l'ancienne clé et la base peut encore lui écrire. L'iPhone ne change pas. |
| `SECRET_SESSION` | La seule clé du serveur qui se change. Écrivez-nous « changer SECRET_SESSION » : l'équipe vous donne une ligne qui la tire sur votre PC, sans nous la montrer (`/preparer` n'en tire pas une seule). Jeu coupé, rien ne presse. L'équipe choisit l'heure avec vous : rouvrez ou redémarrez de préférence un soir de semaine entre 19h et 20h, jamais de 17h30 à 18h30. Ne la changez pas du dimanche 18h au lundi 4h, ni pendant une coupure commencée dans ce créneau : un titre départagé au sort pourrait changer. Une fois la clé changée, les anciennes connexions n'ouvrent plus rien. Pour cette clé, il n'y a rien d'autre à faire avant de rouvrir, avec l'équipe et aux heures dites plus haut. Seul cas à nous signaler avant de rouvrir : si la base a pu être modifiée par l'intrus. Le serveur efface les traces des anciennes connexions en 30 jours au plus. D'ici là, le message de 18h part encore vers les anciens appareils : c'est par lui que passerait l'avis aux joueurs (partie 4, pas encore construit). Notez ce choix dans votre note, et dites-le à la CNIL : la clé changée a fermé les anciennes connexions, et vous gardez leurs traces pour prévenir, un par un, les joueurs qui reçoivent le message de 18h. | Tout le monde est déconnecté et se reconnecte avec Apple ou Google ; réponses, scores, paris et titres restent. Un invité qui n'a pas encore son compte perd son défi : envoyez-lui un nouveau lien. Les liens déjà envoyés ne s'ouvrent plus (invitations, créateur, relecteur d'Apple) : à refaire ; le lien de coupure, lui, marche encore ; celui du relecteur passe par une commande chez Scalingo, coût dit avant ▲. Le message de 18h arrive encore sur un appareil déconnecté ; le toucher ramène à l'accueil. Sur un iPhone, il arrive aussi après « Me déconnecter », jusqu'à 30 jours, alors que l'écran dit qu'il s'arrête. Pour l'arrêter, le joueur se reconnecte, coupe le message de 18h dans Réglages, puis se déconnecte s'il le veut. Le reste de la journée, chez un joueur de plusieurs cercles, un proche commun peut être proposé dans un autre cercle ; aucun pari ne change. |
| `CLE_REPONSES`, `CLE_IDENTITES` | **Jamais changées** : le serveur refuserait de démarrer, sinon les réponses seraient illisibles et les comptes introuvables. Sans la base, elles n'ouvrent rien. | Si la base est partie avec `CLE_REPONSES`, les réponses sont lisibles : dites-le à la CNIL et aux joueurs. |

À laisser tels quels, ce ne sont pas des secrets : `RESPONSABLE`, `RESPONSABLE_PRENOM`, `RESPONSABLE_CONTACT`, `ADRESSE_PUBLIQUE`, `PREMIER_JOUR`, `APPLE_ID_EQUIPE`, `APPLE_ID_APPLICATION`. N'ajoutez jamais `FIN_DU_TEST` : il annoncerait un arrêt du jeu.

## 3. Sous 72 heures : la CNIL (RGPD, art. 33)

- **C'est vous qui notifiez**, comme responsable, par le seul service en ligne de la CNIL, gratuit. On y entre par la page « Notifier une violation de données personnelles » de `cnil.fr` ▲ : vue dans une recherche, site bloqué ici. Le formulaire est, de mémoire, sur `notifications.cnil.fr` ▲.
- **Quand** : dès qu'une donnée de joueur a pu être vue, copiée, changée ou perdue sans droit, bug compris. Dans le doute, notifiez. Le registre seul suffit pour une clé montrée, révoquée dans l'heure, sans aucun signe d'usage.
- **Le contenu** (art. 33.3) :
  1. ce qui s'est passé, et depuis quand ; combien de joueurs, à peu près (testeurs, ou téléchargements d'App Store Connect), et combien de lignes de la base, à peu près ; quelles données. Ce sont les réponses chiffrées (dites si `CLE_REPONSES` est partie aussi), les pseudos, les cercles et leurs membres, les devinettes, les titres, les tempéraments, les Pas de Côté, les empreintes d'identifiants, les identifiants d'iPhone et les abonnements de Chrome qui servent au message de 18h. Peut-être des 15 à 17 ans. Ni nom, ni e-mail, ni téléphone ;
  2. un contact : vous, à l'adresse de `RESPONSABLE_CONTACT` ;
  3. les conséquences probables : des opinions politiques, sous des pseudos, connues hors du cercle, en pleine campagne ;
  4. vos mesures, prises ou prévues : celles de votre note.
- **En plusieurs fois** (art. 33.4) : d'abord ce que vous savez, ensuite le reste. Après 72 heures, la notification dit pourquoi (art. 33.1).
- **Le registre** (art. 33.5) : votre note, avec chaque violation, ses effets, les mesures. J'y mets aussi un doute écarté, avec sa raison. La lettre de l'article ne l'exige pas, mais cela montre que rien n'a été tu.

## 4. Dans les meilleurs délais : les joueurs (art. 34)

**Dès que vous notifiez la CNIL, vous prévenez aussi les joueurs**, sans attendre sa réponse. Ce sont des opinions politiques : par prudence, on suppose le risque élevé (art. 34.1 ; les lignes directrices européennes vont dans ce sens). Le chiffrement dispenserait de prévenir si seule une base chiffrée était partie, sans sa clé (art. 34.3.a). Mais les pseudos, les cercles, les verdicts, les tempéraments et les Pas de Côté y sont en clair.

**Le message**, à adapter (art. 34.2), sans jamais écrire « tes données sont en sécurité » :

> **Elenchos : un incident touche tes données.**
> Le {date}, {ce qui s'est passé, en une phrase : par exemple, quelqu'un a copié la base du jeu}. Je l'ai découvert le {date}.
> Ce qui est touché : {par exemple, ton pseudo, tes cercles et leurs membres, tes devinettes, tes titres}. {Tes réponses sont chiffrées, et leur clé n'a pas été prise. / Tes réponses ont pu être lues.} Le jeu ne garde ni ton nom, ni ton e-mail, ni ton numéro.
> Pour toi, cela veut dire que quelqu'un hors de ton cercle pourrait connaître tes réponses aux textes de l'Assemblée, donc tes opinions politiques, sous ton pseudo.
> Ce que j'ai fait : {couper le jeu, changer les mots de passe et les clés, prévenir la CNIL le {date}}.
> Ce que tu peux faire : Elenchos ne te demandera jamais ton mot de passe ; un message qui le demande est un piège. « Tout effacer » (Moi › Réglages) efface ce que garde le jeu, pas la copie déjà prise. Une question : {contact}. Tu peux aussi te plaindre à la CNIL (cnil.fr).
> {prenom}, qui publie Elenchos

**Par où.** Le jeu ne garde aucune adresse, et l'application n'affiche aucun avis venu du serveur. Dans l'ordre :
1. ceux que vous connaissez : un message privé, par le même moyen que leur invitation ;
2. tous, à la réouverture (exception prévue pour une fuite, que vous avez ratifiée ; pas encore construite) : l'équipe ajouterait une page sur le site du jeu et, un soir, à la place du message de 18h du jour, un message exceptionnel qui en donne l'adresse ▲. Pas de nouvelle version de l'application, mais du code neuf sur le serveur : il faut l'écrire, le tester, puis le mettre en ligne. Cette mise en ligne suit les règles du moment : votre « allez-y » écrit ; une fois la règle des heures revenue (partie 2), jamais de 15h à 19h ni le dimanche, l'outil le refuse ; après la sortie, ce feu vert se donne la veille. Ce message n'atteint que ceux qui ont accepté le message de 18h. Si les clés de la version Chrome ont été changées (partie 2), il n'atteint un joueur de Chrome qu'une fois le jeu rouvert par lui ; et, si `SECRET_SESSION` a changé en même temps, qu'une fois reconnecté avec Google ;
3. les autres : une communication publique (art. 34.3.c), par la page du point 2 et par le texte promotionnel de la fiche App Store, qui se change sans nouvelle version ▲.

## 5. Qui d'autre

| Qui | Pourquoi | Coût |
|---|---|---|
| Scalingo, par le support du tableau de bord ▲ | Ce qu'il voit ; garder ses journaux (durée à lui demander) ; changer le mot de passe de la base | Gratuit ▲ |
| Apple, `developer.apple.com/contact` ▲ | Votre compte ou une clé .p8 touchés. Ce que son contrat exige n'a pas pu être vérifié ▲. Apple peut fermer un compte dont un intrus se sert : qu'il l'apprenne par vous. | Gratuit |
| GitHub, par son support ▲ | Votre compte touché | Gratuit |
| Police ou gendarmerie | Une plainte, si quelqu'un est entré ou vous fait chanter | Gratuit |
| Un avocat en données personnelles | Relire la notification et le message ; vous défendre | Payant, sur devis, sans montant connu de l'équipe. Vous aviez écarté ces frais : en cas de vraie fuite, la question vous sera reposée. Aucune dépense sans votre accord écrit. |

## 6. Ce que vous ne faites jamais

- **Effacer une trace** : ni journaux, ni e-mails reçus, ni l'application ou la base chez Scalingo, ni « Tout effacer » sur votre compte, ni une sauvegarde restaurée sans l'équipe.
- **Payer une rançon**, ni répondre au maître chanteur : gardez son message pour la plainte.
- **Parler en public avant d'avoir notifié la CNIL** : ni publication, ni déclaration. À la presse : « je vous répondrai dès que possible ».
- **Rassurer à tort** : jamais « tes données sont en sécurité », jamais « rien de grave » avant de savoir.
- **Transférer le lien de coupure** : ne transférez jamais le lien ni son e-mail, ne nous l'envoyez jamais. Qui l'a peut couper et rouvrir le jeu. S'il a pu partir, refaites-le (`lien-coupure.md`) : l'ancien ne marche plus. C'est une commande chez Scalingo : 0 € pendant l'essai gratuit, moins d'un centime après.
- **Nous envoyer** une clé, une capture de **Logs** ou d'**Environment**, une ligne de journal entière. Seulement les mots que le guide nomme, par exemple « pret », « pas de base », « erreur » suivi d'un code comme `42501`, un nom de réglage.
- **Créer des clés** sur `/preparer`, ou changer `CLE_REPONSES` ou `CLE_IDENTITES`.
- **Accepter une offre d'aide** arrivée d'elle-même après la fuite.

---

**Décisions antérieures touchées** (D-078, ratifié par vous le 23 décembre, D-101 point 1) : une fuite se traite à toute heure, même pendant une relecture d'Apple (exception à D-043, point 2, appliqué aux réglages et aux redémarrages par le guide, partie 6, et par le pas-à-pas App Store, 5.3 et liste « jamais » ; de retour à la sortie, ou dès votre première invitation si vous avez répondu « Oui, et les heures reviennent ») ; un message de 18h exceptionnel, un soir, à la place de celui du jour, pour tenir l'art. 34 (exception à D-014, E1, D-077 point 3 et P-05 ; sa mise en ligne suit D-043 point 2 et D-054 tels qu'ils valent ce jour-là) ; 0 conteneur pour couper (exception au guide, 3.6), devenu le second geste : le premier est le lien de coupure (décidé par délégation, D-107 ; il modifie D-078 point 3 et la dernière phrase de D-101 point 2, qui gardait les conteneurs à 0 comme geste de la page ; le « mode maintenance » que D-078 laissait non construit l'est désormais, côté serveur seulement, sans écran de joueur nouveau : cela touche D-075 point 1, le contenu de la première version, et pas D-014) ; changer `SECRET_SESSION` en journée peut enfreindre R8 (D-030 ; D-065, point 1) ce jour-là ; l'avis aux joueurs que l'équipe propose de construire toucherait D-075, point 1, et D-014 s'il entrait dans la 1.0. D-076, point 2 (lancement discret) tient : la page d'incident et la fiche ne disent que l'incident, sans un mot de la campagne. La page n'ajoute pas l'étape « supprimer les sessions » que demandait D-126 (« À aligner », dernière puce) : on rouvre sans supprimer, choix de l'orchestrateur par délégation (D-102 point 1, D-137), d'abord contre l'avis de Juridique, qui s'y est rangé, renversable ; D-117 point 7 a et D-120 tiennent, rien n'étant effacé. Changer les clés de la version Chrome est une exception au guide « Allumer la version navigateur » (« Ne créez pas d'autres clés », et sa liste « jamais »).

**Limites** : articles 33 et 34 cités de mémoire (textes stables depuis 2018) ; non vérifiés ▲ : le service de la CNIL, les écrans de Scalingo, d'Apple et de GitHub, le contrat d'Apple, l'effet d'un certificat révoqué, le texte promotionnel ; jamais essayés sur le vrai jeu : la coupure par le lien (pas d'essai à la main, comme vous l'avez demandé le 23 décembre : à chaque installation, des tests coupent puis rouvrent le programme du jeu sur une fausse base, et l'équipe rejoue ses requêtes sur une base d'essai, sur sa machine ; la ligne de `lien-coupure.md` vérifie le lien contre la vraie base, sans couper ; l'écran des joueurs face au jeu coupé, et la page de la coupure, ont tourné dans Chromium, pas encore dans le navigateur de l'iPhone ; pendant une installation, un second serveur peut répondre encore 10 secondes après le geste), la coupure à 0 conteneur et la réouverture, le changement de `SECRET_SESSION` et la réouverture sans supprimer les sessions (lus dans le code par Back-end, rien d'exécuté), le changement des clés de la version Chrome (lu dans le code, vu sur ordinateur seulement, jamais sur un vrai téléphone Android ; la page des clés jeu coupé par le lien : non essayée) ; à tester avec de vraies personnes : le message aux joueurs est-il compris, sans affoler ni rassurer à tort ?

**Renvois** :
- Partie 2, premier paragraphe : « Arbitré par l'équipe », D-078 ; « ratifié par vous le 23 décembre », D-101 ; « les listes “jamais” du guide », le guide, partie 6 ; « faire refuser Elenchos », D-075.
- Partie 2, geste 3, le second geste : « exception au guide », le guide, 3.6.
- Partie 2, tableau, ligne `SECRET_SESSION`, colonne « Ce qui casse » : « coût dit avant », D-063.
- Partie 3, « Le contenu », point 1 : « Peut-être des 15 à 17 ans », D-076 ; « Ni nom, ni e-mail, ni téléphone », P-01, P-03.
- Partie 4, « Par où » : « Le jeu ne garde aucune adresse », D-075 et D-077, point 7. Point 2 : « exception prévue pour une fuite », D-078, point 2 ; « ce feu vert se donne la veille », D-054.
- Partie 5, tableau, ligne « Un avocat en données personnelles » : « Vous aviez écarté ces frais », D-056, D-075 ; « Aucune dépense sans votre accord écrit », D-063.
- Partie 6, « Nous envoyer » : « un nom de réglage », D-048 et D-052, point 3.
- Limites : « comme vous l'avez demandé le 23 décembre », D-101, point 2.

---

*Note d'équipe, à ne pas coller. Relu par le Vérificateur (deux passes) et par Cohérence sur le modèle de relecture (D-071), passe du 22 décembre : `rapports/trois-livrables-coherence-d071.md` ; leurs corrections sont appliquées. Partie 2 (gestes 3 et 6), partie 6 et limites changées le 23 décembre par Back-end, pour la coupure par le lien (D-101, D-107), puis corrigées le même jour d'après la revue de code et Cohérence (`rapports/coupure-revue-code.md`, `rapports/coupure-documents-coherence.md`), puis d'après les mots d'UX (`rapports/coupure-mots-ux.md`) et Cohérence (`rapports/coupure-guides-coherence.md`) : à relire par le Vérificateur. Les mots de la page cités au geste 3 sont ceux de la mise à jour qui les apporte ; si cette page part avant, prendre les deux variantes de la réponse 3 d'UX. D-107 n'est que proposée tant que le porteur n'a pas répondu à la question « Coupure » : cette version ne part qu'après son inscription. Corrigé ensuite d'après le Vérificateur (`rapports/coupure-guides-verificateur.md`, corrections 6 à 8). Si le porteur répond « Non, pas de lien » à la question « Coupure », le geste 3 ne part pas : la page reste celle d'avant la coupure par le lien. Le 24 décembre, Juridique, avec Back-end, ajoute l'étape « supprimer les sessions » (ligne `SECRET_SESSION`, partie 4 point 2, limites), d'après D-126 (« À aligner ») et `rapports/lot7-serveur-tour10-construit.md`, partie 5 (`rapports/fuite-page-24-decembre-construit.md`). Back-end, consulté ensuite, montre qu'elle n'apporte rien contre l'intrus (la clé changée tue déjà les anciennes sessions) et prive l'avis aux joueurs de ses destinataires ; il propose de rouvrir sans supprimer, et ajoute la ligne `VAPID_CLE_PRIVEE` (`rapports/fuite-page-backend.md`). Juridique proposait de supprimer ; l'orchestrateur a retenu l'avis de Back-end, par délégation (D-102 point 1), renversable, rien n'étant effacé, et Juridique s'y est rangé, en ajoutant la phrase sur la note et la CNIL (`rapports/fuite-page-juridique.md`). Inscrit au journal en D-137. Relu par Cohérence (`rapports/fuite-page-coherence.md`, corrections 1 à 9 faites), puis par le Vérificateur (`rapports/fuite-page-verificateur.md`, OK avec corrections mineures, faites ; sa correction 6 faite d'après Back-end, `rapports/fuite-page-backend-2.md`).*
