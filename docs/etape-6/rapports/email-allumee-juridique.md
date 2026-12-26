<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La voie e-mail allumée avant l'envoi : l'avis de Juridique

J'ai lu les sources, le code (`email.ts`, `connexion.ts`, `menage.ts`, `reglages.js`, `emporter.ts`, `demonstration.ts`) et le rapport `rapports/email-scaleway-sources.md` (parties 2, 3, 7 et 8). Les lignes qui dépendent de ce que garde Scaleway sont dans la partie « Après les faits de Scaleway ». Elle l'emporte sur les points 3 et 4 quand ils renvoient à elle.

## 1. Les notes pour Apple (`docs/etape-6/sortie/juridique.md`, partie 5)

**Le relecteur peut se connecter par e-mail avec sa propre adresse.** Au bout du défi, la voie e-mail est en mode « creation ». Elle envoie le code à n'importe quelle adresse (`connexion.ts`, `butDeLEmail` ; `connu = true`). **Le lien du relecteur ne suppose aucune voie.** La marque du relecteur se pose à la naissance du cercle de démonstration, avant le compte (`demonstration.ts`, « Les bornes »). La fin du parcours est la même pour les trois voies (`terminer`). Seule la phrase sur la fenêtre d'Apple vise une voie, et elle le dit déjà (« With Sign in with Apple »).

**Une seule phrase du texte change**, en A comme en B (l. 470) :
- Actuelle : `3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed.`
- Nouvelle : `3. Create the account with Sign in with Apple (Google and an e-mail code are also offered). No demo credentials are needed.`
- Elle passe de 24 à 44 octets, soit +20, tout en ASCII. « No demo credentials are needed » reste vrai : le relecteur se sert de son adresse.

**Aucune phrase de « Privacy and data ».** L'ancienne phrase [e-mail] (« … Elenchos keeps only a keyed hash of it », 163 octets) serait inexacte, et pas seulement trop longue : Scaleway, notre sous-traitant, garde l'adresse. La fiche « App Privacy » déclare l'adresse, et « Qui, durée, droits » dit le reste. « Players write only a nickname and a circle name » reste vrai : cette phrase parle de ce que les autres voient (règle 1.2), et l'adresse tapée pour se connecter n'est vue par personne.

**Les en-têtes de 5.1 (l. 457) et de 5.2 (l. 487)**
- Actuel : « **Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon.** »
- Nouveau : « **Valables avec la voie e-mail allumée le jour de l'envoi, et sans la raison écrite, qui arrive après la sortie (D-142 point 6). Si la voie est éteinte ce jour-là, l'étape 3 reprend « (Google is also offered) » ; rien d'autre ne change. La voie ne s'allume ni ne s'éteint pendant la relecture.** »

**Les tailles** (calculées à la main : la base mesurée plus 20 octets)
- 5.1, l. 461. Nouveau : « **La taille** : 3 947 octets (3 927 signes), lien posé sur 96 signes et adresse posée une fois, sur 28 ; 3 965 si chaque saut de ligne compte double. La limite est de 4 000 octets (aide d'App Store Connect, « App Review information », lue le 25 décembre 2026). Marge : 53 octets, ou 35. Voie éteinte : 3 927 et 3 945. »
- 5.2, l. 489. Nouveau : « **3 964 octets** (3 944 signes) ; 3 982 si chaque saut de ligne compte double. Marge : 36 octets, ou 18. Voie éteinte : 3 944 et 3 962. »
- Le lien fait exactement 96 signes : 53 signes fixes, puis 43 (`lien-relecteur-seul.md`, geste 7). Le reste de la marge sert à l'adresse de contact. Dans le pire cas (B, sauts de ligne comptés double), elle tient jusqu'à 46 signes. Si elle est plus longue, il faut couper dans B « so that it opens the app », à l'étape 1 (25 octets, espace compris).

**5.3, les cas à prévoir**
- Puce 1 : « A fait alors 3 865 octets, B 3 882. » devient « A fait alors 3 885 octets, B 3 902 (voie éteinte : 3 865 et 3 882). »
- Puce 2 : « A tient jusqu'à un lien de 169 signes, B jusqu'à 152 ; 151 et 134 si chaque saut de ligne compte double. » devient « A tient jusqu'à un lien de 149 signes, B jusqu'à 132 ; 131 et 114 si chaque saut de ligne compte double. »
- Puce 3, remplacée : « **La voie e-mail est éteinte le jour de l'envoi** (essai raté, service payant : D-146 point 1) : l'étape 3 reprend « (Google is also offered) », rien d'autre ne change. Le message « tout est prêt pour l'envoi » (guide 1.9) dit A ou B, et voie allumée ou éteinte. **La raison écrite** n'entre pas dans la version envoyée (D-142 point 6) ; si elle y entrait, elle rendrait fausses « Players write only a nickname and a circle name » et « There are no posts, comments, messages ». »
- Puce ajoutée : « **La phrase sur l'empreinte n'est pas reprise.** Même avec de la place, elle serait inexacte : Scaleway garde l'adresse. La fiche « App Privacy » déclare l'adresse. »

**5.4, la remarque de la l. 521**, nouvelle forme : « **« (Google and an e-mail code are also offered) »**. « Google » ne se retire que si vous avez choisi, par QCM, de sortir avec Apple seul ; sans ce choix, l'envoi attend que Google soit réglé (D-075, point 1 ; `pas-a-pas-app-store.md`, 1.6). « an e-mail code » ne reste que si la voie est allumée le jour de l'envoi, et jusqu'à la réponse d'Apple. Le relecteur s'en sert avec sa propre adresse (`connexion.ts`, `butDeLEmail`) ; le lien ne suppose aucune voie (`demonstration.ts`, « Les bornes »). Ce que la phrase suppose : l'essai d'avant l'envoi (D-146 point 1) reçoit le code dans la boîte de réception d'une adresse iCloud, pas seulement Gmail. Sinon, la voie ne s'allume pas. »

**À aligner mot pour mot** (D-117 point 4 d) :
- `mots-jeu-entier.md` 11.2, dont les remarques des l. 794 à 796, à remplacer ;
- `pas-a-pas-app-store.md` 4.5 i ;
- `sortie/etape3-relecture-apple.md`, texte C ;
- `chemin-app-store.md` 3.4 (l. 187 et 191).

## 2. La fiche « App Privacy » (`juridique.md` 4.1, l. 373)

- Actuel : « | **Contact Info › Email Address** | empreinte de l'adresse (voie e-mail) | **Non dans la première version** : la voie e-mail est éteinte […] | — | — | Le jour où la voie e-mail s'allume : Oui, liée, App Functionality. **La fiche et le manifeste doivent être mis à jour avant.** | »
- Nouveau : « | **Contact Info › Email Address** | l'adresse de qui choisit le code par e-mail. Elle passe par le serveur et par Scaleway, qui envoie le code et garde l'adresse dans une trace de chaque envoi. La base n'en garde qu'une empreinte avec clé (P-01). Apple et Google ne nous en donnent aucune (P-03) | **Oui** | **Oui** | Non | **App Functionality**, rien d'autre | »

**Mes raisons** (puce à ajouter sous le tableau)
- **Collectée.** Pour Apple, collecter, c'est envoyer une donnée hors du téléphone et la garder au-delà du temps de la requête. L'empreinte reste tant que le compte existe, et Scaleway, qui agit pour nous, garde l'adresse. Chacun des deux suffit. Une adresse en empreinte reste une « Email Address » (vérifié le 21 décembre).
- **Liée.** L'empreinte est la clé du compte.
- **Pas de pistage.** Rien n'est croisé avec les données d'autres sociétés pour la publicité, ni donné à un courtier en données.
- **Un seul usage, App Functionality.** Chez Apple, il couvre l'identification et la sécurité (de mémoire) : créer le compte, le retrouver, limiter les essais. Aucun total ne compte les envois : le journal ne garde que le code HTTP.
- **L'exception des données facultatives ne joue pas** : la connexion fait partie du fonctionnement principal (critères d'Apple, de mémoire).

**« Ce que la fiche affichera »** (l. 381) : « Données liées à vous : Coordonnées, Informations sensibles, Contenu utilisateur, Identifiants, Données d'utilisation. Données utilisées pour vous suivre : aucune. » (« Coordonnées » traduit Contact Info, de mémoire.)

**Le manifeste** : il suit `mots-jeu-entier.md` 11.1 (`NSPrivacyCollectedDataTypeEmailAddress`, liée, sans pistage, App Functionality). Il doit être dans la fabrication envoyée à Apple. **Changement de l'ordre de 11.1, point 1** (document d'équipe, pas une décision) : l'application n'est pas publique et le porteur est le seul sur iPhone (D-141 point 1). Il suffit donc que la fiche porte les six types au moment de l'envoi (geste 13), avant « Submit ». Elle n'a pas besoin d'être publiée avant l'allumage.

**« Pour vous »**
- l. 42, nouveau : « - [ ] **Confidentialité de l'app (« App Privacy »)** : répondre « Yes » à la collecte, puis déclarer les six types de données du tableau 4.1, dont l'adresse e-mail. Tous sont « liés à la personne », aucun ne sert au pistage. Si la connexion par e-mail est éteinte le jour de l'envoi, l'équipe vous dit s'il faut la retirer. »
- l. 28, fin : « Il est impossible : le jeu ne garde aucune adresse, pas même celle de la connexion par e-mail. »
- l. 17 à 22 : un point 5 s'ajoute (texte dans « Après les faits de Scaleway », partie B).
- l. 64 (« En bref, pour l'équipe ») : « […] et le code par e-mail, tant que sa voie est éteinte. » devient « Restent au futur les totaux tirés des réponses, que le jeu ne calcule pas encore. Le code par e-mail est au présent, dans des phrases en « si tu » qui restent vraies si la voie s'éteint. »
- Le reste de « Ce que vous ferez vous-même » ne change pas (« Sign-in required » reste décoché).

## 3. « Qui, durée, droits »

**La ligne de `reglages.js` l. 376 devient fausse avec l'e-mail.** « Pour te connecter, une fenêtre d'Apple ou de Google s'ouvre » dit que toute connexion passe par eux. Avec le code, aucune fenêtre ne s'ouvre, et nous recevons l'adresse.
- Nouveau (celui de `mots-jeu-entier.md` 10.2, déjà relu) : « Si tu te connectes avec Apple ou Google, une fenêtre de leur part s’ouvre : c’est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu’un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t’y connectes, jamais ce que tu réponds. »

**Les autres lignes de la voie e-mail** sont dans la partie B :
- « Ce qui est gardé », 2e ligne (l. 287), au présent ;
- la ligne de Scaleway, ajoutée **après** « Ces deux sociétés sont américaines… » (l. 377), qui doit suivre Apple et Google ;
- la ligne de « Combien de temps », ajoutée après celle du limiteur (l. 347).

Elles remplacent le paragraphe « Quand la connexion par e-mail s'allume » de `juridique.md` 2.1 (l. 234 à 236).

**Où les poser : d'un coup, sans crochet.** Chaque ligne commence par « si tu » et reste vraie si la voie s'éteint. Elles remplacent donc le bloc `n6Email` proposé en 10.2, qui n'est pas construit et demanderait du code à tester. Une option non retenue : ce bloc, conditionné à `voies.email`. Il est plus exact quand la voie est éteinte, mais plus risqué avant dimanche. Les lignes passent dans Chrome sans rien changer : les points d'ancrage de `WEB.n6` ne bougent pas, et le code est offert sur la porte web (`voiesOffertes` n'y exclut qu'Apple ; D-094 point 1 : « jusqu'à l'e-mail »). Les commentaires de `reglages.js` (l. 240 à 245 et 285 à 286) sont à mettre à jour.

**Relu sans changement**
- « En bref », « Qui », « Âge », « Les textes ».
- « Pourquoi » : le compte (art. 6.1.b) et la protection (art. 6.1.f) couvrent l'adresse et la limite des codes.
- « Tes droits » : la l. 356 dit « immédiat dans le jeu » ; les l. 360 et 361 ne disent rien de faux pour un compte e-mail ; la l. 365 dit « le jeu ne garde pas ton adresse », toujours vrai.
- « Combien de temps », l. 339 : la ligne ajoutée y ajoute une exception.
- **Mentions légales** : Scaleway n'héberge pas le contenu publié du jeu au sens de la LCEN (loi pour la confiance dans l'économie numérique). Rien à ajouter.
- **Carte d'accord** : elle ne parle pas de la connexion. Rien ne change, donc pas de nouvelle version de la carte et pas d'accord à redonner.
- `emporter.ts` (l. 68, 344 et 345) est déjà juste.

## 4. `donnees.md` et le registre

Le détail, avec les faits de Scaleway, est dans « Après les faits de Scaleway », partie D. Sans dépendre de ces faits :
- `donnees.md`, l. 414 : « ligne gardée au plus 24 heures » contredit la règle du tableau (l. 399 : une durée est une échéance, et le ménage passe chaque jour). En vrai, une demande reste 48 heures au plus. Elle part dès qu'un code est accepté (`connexion.ts` l. 626).
- `registre.md`, l. 7 : retirer « et Scaleway quand la voie e-mail s'allumera », et ajouter l'entrée R-S1.
- R-G2, l. 42 : « c'est alors la seule voie offerte » devient faux. Nouveau : « Google y est offert, et le code par e-mail quand sa voie est allumée ; jamais Apple (D-094, point 1 ; `connexion.ts`, `voiesOffertes`). »
- R-G2, l. 53 : « la voie e-mail, prévue (D-083, point 3), deviendrait le repli » devient « la voie e-mail, allumée (D-146 point 1), est le repli ».
- R-G2, l. 55 : citer la nouvelle ligne « Si tu te connectes avec Apple ou Google… ».

## 5. Ce qui bloque, côté droit

**Bloque l'allumage**
- **Les lignes dans la version du serveur.** Chrome et `/confidentialite` suivent le serveur, et un nouvel invité dans Chrome verrait le bouton. Il faut donc une mise en ligne, avec un « allez-y ».
- **L'objet de l'e-mail sans le code** (partie A). Il part dans la même mise en ligne.
- **La demande d'effacement envoyée à Scaleway** (partie C).

**Bloque l'envoi à Apple, pas l'allumage**
- **Les lignes et le manifeste dans la fabrication envoyée.** L'application embarque N6 (`ecrans/reglages.js`, `partiesDeN6`). `chemin-app-store.md` partie 7 (« Il n'oblige pas à refaire l'application ») n'est donc vrai que si les deux entrent dans la version 25. Sinon, il faut une 26 avant l'envoi.
- **La fiche avec six types, et les notes de la partie 1.**

**Ne bloque pas**
- **Prévenir les joueurs déjà inscrits.** Rien ne change pour eux : un compte ne peut pas ajouter d'adresse (`butDeLEmail` rend null pour une session de compte). L'article 13 vaut à la collecte, et aucune finalité ne change.
- **La carte d'accord.** Elle ne change pas, et D-079 point 2 n'est pas touché.
- **Le contrat de sous-traitance.** Il existe : on l'accepte à l'inscription (partie 8 du rapport).

**À traiter avant la sortie publique**
- La borne de la trace de Scaleway (partie C).
- L'entrée R-S1 du registre.
- La ligne de l'analyse d'impact.
- Avant l'achat du domaine : vérifier que l'annuaire public ne montrera ni l'adresse ni le téléphone du porteur (D-076 point 3). De mémoire, l'Afnic les masque par défaut pour un particulier ; ce n'est pas vérifié.

## Après les faits de Scaleway

### A. L'objet perd le code

Oui. Scaleway garde l'objet à côté de l'adresse tant que le domaine est actif, alors que le corps est effacé dès la remise. Mettre le code dans l'objet le garde donc sans fin, sans aucun besoin (art. 5.1.c et 25). Le risque est faible, puisque le code vaut 15 minutes, une fois, mais le corriger ne coûte rien.
- `jeu/src/serveur/email.ts`, `messageDuCode`, l. 53. Actuel : « Ton code Elenchos : {code} ». **Nouveau : « Ton code Elenchos »**.
- Le corps ne change pas (« Ton code : {code}. Il est valable 15 minutes, une seule fois. Tu n’as rien demandé ? Ignore ce message. »). L'aperçu de l'écran verrouillé montre encore le code.
- Ce sont les mots d'UX (N7) : UX confirme.
- L'essai vérifie que l'iPhone propose bien le code sans l'objet (champ `one-time-code`). Sinon, le joueur le recopie : c'est acceptable.

### B. Les lignes, mot pour mot

**« Ce qui est gardé », 2e ligne** (`reglages.js` l. 287 ; `juridique.md` l. 155)
- Actuelle : « Une empreinte de l’identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l’identifiant. L’adresse e-mail elle-même ne sera jamais gardée. »
- Nouvelle : « Une empreinte de l’identifiant que donne Apple ou Google, ou de ton adresse e-mail si tu te connectes par un code. Une empreinte est un code calculé à partir de cet identifiant ou de cette adresse : elle sert à te reconnaître. Sans la clé, gardée à part, on ne peut pas en retrouver l’identifiant ni l’adresse. La base du jeu ne garde jamais ton adresse elle-même ; le service qui envoie nos e-mails en garde une trace (voir « Où, et chez qui »). »
- « La base du jeu » et non « par Elenchos ». « Elenchos ne garde jamais ton adresse » serait faux deux fois : Scaleway la garde pour nous, comme sous-traitant, et la boîte de contact garde l'adresse de qui écrit. « Nos e-mails » et non « le code », pour ne pas mêler les deux sens de « code » dans la même ligne.

**« Où, et chez qui », ajoutée après « Ces deux sociétés sont américaines… »**
« Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d’envoi d’e-mails, pour t’envoyer le code. Il la traite pour nous, en France, selon un contrat qui l’y oblige (RGPD, article 28). Le code vaut 15 minutes. Le message lui-même est effacé chez Scaleway dès qu’il est remis à ta messagerie (15 jours au plus s’il ne peut pas l’être), et ses copies de secours en 7 jours. Scaleway garde en revanche une trace de chaque envoi : ton adresse, l’objet du message et l’heure. Elle reste tant qu’Elenchos envoie ses e-mails par lui, sauf si nous en demandons l’effacement avant. « Tout effacer » ne l’atteint pas : pour la faire effacer, écris à {contact}. »
- « Il la traite pour nous », sans « ne… que » : les conditions propres au service et la politique contre le spam n'ont pas été lues. Elles pourraient prévoir un usage propre des traces.
- La phrase « Elle reste … sauf si … avant » est vraie aujourd'hui, et le reste quand les effacements commenceront. On peut donc l'embarquer dans l'application.

**« Combien de temps », ajoutée après la ligne du limiteur**
« Une demande de code par e-mail est gardée 48 heures au plus, pour limiter les essais, et effacée dès que le code est accepté. Chez Scaleway, la trace de chaque envoi reste tant qu’Elenchos envoie ses e-mails par lui, sauf si nous en demandons l’effacement avant (voir « Où, et chez qui »). »

**Quand la borne sera confirmée par écrit** (partie C), on pose sur le serveur d'abord, puis dans l'application à la mise à jour suivante :
- dans la ligne de Scaleway, la phrase « Elle reste … avant. » devient « Nous lui en demandons l’effacement chaque mois : elle ne reste pas plus de deux mois. » ;
- dans la ligne de « Combien de temps », la fin devient « … reste deux mois au plus (voir « Où, et chez qui ») ».

Pendant cet écart, l'application annonce une durée plus longue que la vraie, ce qui ne trompe personne à son détriment.

**« Pour vous », point 5** (`juridique.md`, après la l. 22) : « 5. **Une connexion par code e-mail**, en plus d'Apple et de Google. L'adresse sert seulement à envoyer le code, valable 15 minutes. La base du jeu n'en garde qu'une empreinte, qui ne permet pas de retrouver l'adresse. L'e-mail part par Scaleway, un service français. Il efface le message dès qu'il est remis, mais garde l'adresse dans une trace de chaque envoi, tant que le jeu se sert de lui. L'équipe vous proposera de lui en demander l'effacement chaque mois. Les joueurs déjà inscrits n'ont rien à refaire : la carte d'accord ne change pas. En ouvrant le compte Scaleway, vous acceptez son contrat de sous-traitance ; gardez-le, sans nous l'envoyer. »

### C. « Tant que le domaine est actif » : acceptable ?

**Non, pas durablement.**
- Notre seul besoin est de remettre un code de 15 minutes, et de pouvoir vérifier une remise pendant quelques semaines.
- Garder sans fin l'adresse de chaque joueur, à côté de « Ton code Elenchos », y compris après « Tout effacer », dépasse ce besoin (RGPD, art. 5.1.e).
- Un sous-traitant ne garde que sur nos instructions (art. 28.3.a et 28.3.g).
- Le dire dans la page règle la transparence (art. 13.2.a), pas la proportion.
- Même pour des journaux de sécurité, la CNIL donne un repère de 6 mois à 1 an (recommandation sur la journalisation, de mémoire).

**Ce qui la rend acceptable, dans l'ordre**
1. **(Recommandé)** Avant l'allumage, le porteur écrit au support de Scaleway. Il demande :
   - l'effacement, chaque mois, des traces de plus de 7 jours de notre domaine, ou une durée réglée pour ce domaine dès maintenant ;
   - une confirmation écrite.

   La source dit seulement que l'effacement d'« e-mails, d'adresses ou de journaux précis » se demande par ticket : il faut confirmer qu'un effacement par date est accepté. Si oui, on propose au porteur l'habitude d'un ticket par mois, environ deux minutes, comme pour la boîte de contact (D-145 d), et la page dit « deux mois au plus ».
2. Si Scaleway refuse : retirer puis reposer le domaine d'envoi chaque trimestre, seulement si Scaleway confirme que retirer le domaine efface ses traces. Coût : jusqu'à 48 heures sans e-mail, et une réputation à refaire. C'est mauvais.
3. Un autre service européen dont la durée se règle, prix d'abord (D-063). Il fait reculer l'envoi.
4. **À titre transitoire seulement** : allumer avec les lignes de la partie B, vraies, et l'effacement sur demande, jusqu'à la première mise à jour (fin janvier) au plus tard. Les adresses de cette période sont peu nombreuses (le porteur, un relecteur, peut-être un invité dans Chrome).

Quand Scaleway rendra la durée réglable (annoncé pour 2027), la régler à 30 jours au plus.

**QCM à poser au porteur, plus tard, avec le prochain lot de questions de fond**
- « Chaque mois (Recommandé) » : un ticket chez Scaleway par mois ; la trace ne dépasse pas deux mois.
- « Laisser » : rien à faire, mais l'adresse de chaque joueur reste chez Scaleway sans fin, ce qui est difficile à défendre.
- « Autre service » : une durée qui se règle, mais un prix à lire et un envoi qui recule.

### D. `donnees.md` et le registre

**`donnees.md`**
- **l. 47** (Scaleway, dans « Les mots ») : ajouter « Il envoie le code de la connexion par e-mail (D-146) et garde une trace de chaque envoi, avec l'adresse (partie 4). La copie de secours (P-13) est un autre traitement, dont l'état n'est pas relu ici. »
- **l. 58**, colonne « Vous », **devient fausse** : la console de Scaleway (« Email activity ») montre au porteur l'adresse de chaque envoi. Nouveau : « pas dans la base (P-01) ; mais l'écran des envois de Scaleway vous montre l'adresse de chaque envoi ». Ajouter sous le tableau : « Son adresse passe aussi par Scaleway, qui en garde une trace (partie 4). » Le guide de l'e-mail interdit d'envoyer à l'équipe une capture de cet écran (D-048).
- **l. 403**, colonne « Où » : « Scalingo ; l'adresse passe par Scaleway à chaque envoi et reste dans sa trace (ligne « Trace d'envoi ») ».
- **l. 414**, nouvelle ligne : « | Demande de code par e-mail : empreinte de l'adresse (clé `SECRET_SESSION`), empreinte du code, heures, essais | 4 | Scalingo | Le code vaut 15 minutes, une fois ; 5 essais pour l'ensemble des codes valables d'une adresse. Toutes les demandes d'une adresse partent dès qu'un code est accepté ; sinon, échéance 24 heures, soit 48 heures au plus | `connexion.ts`, `menage.ts` ; P-41 | ».
- **l. 446**, nouvelle ligne : « | Trace d'envoi chez Scaleway : adresses d'expéditeur et de destinataire, objet (« Ton code Elenchos »), adresse internet du serveur de Scalingo, état, heures, essais et réponses du serveur destinataire, identifiants de Scaleway ; journaux rangés avec | 4 | Scaleway, Paris (`fr-par`) ; rien hors de l'Union | Tant que le domaine d'envoi est actif ; effacement de traces précises par ticket. Corps et en-têtes : effacés à la remise, au premier refus définitif ou après 36 heures d'essais (72 heures si jugé indésirable, 15 jours si le domaine est bloqué) ; copies chiffrées 7 jours. « Tout effacer » ne l'atteint pas | `rapports/email-scaleway-sources.md`, partie 7 (`data-privacy.mdx`, validée le 19 octobre 2026, lue le 26 décembre 2026) ; borne proposée : partie C | ».
- **Partie 5**, question ajoutée pour l'avocat : « La trace de Scaleway, hors d'atteinte de « Tout effacer » : quelle durée est proportionnée (art. 5.1.e, 17, 28.3.g) ? Envoyer le code vers la messagerie que le joueur a choisie, si elle est hors d'Europe, est-ce un transfert de notre fait (art. 44), ou fait à sa demande (art. 49.1.b) ? »
- **Partie 6** : un risque ajouté, avec sa parade. Le risque : une adresse nominative reliée à Elenchos chez un sous-traitant. La parade : la borne de la partie C, l'objet sans le code, rien dans notre base.

**`registre.md`, nouvelle entrée « R-S1 — La connexion par code e-mail, envoyé par Scaleway »**

| Rubrique | Contenu |
|---|---|
| **En vigueur** | `VOIE_EMAIL=allumee` et les réglages de Scaleway (D-146 point 1), dans l'application et dans le navigateur. |
| **Finalité** | Créer le compte et reconnaître le joueur sans mot de passe (usage 1). Prouver qu'il tient l'adresse et limiter les essais (usage 4). Ni relance, ni avertissement d'effacement (D-077 point 7). |
| **Personnes concernées** | Les joueurs qui touchent « Recevoir un code par e-mail », relecteurs d'Apple compris. |
| **Gardé chez nous** (Scalingo) | L'empreinte avec clé de l'adresse (`CLE_IDENTITES`), tant que le compte existe (pseudonymisée, art. 4.5). La demande de code (partie D, l. 414). Ni l'adresse ni le code en clair, ni en base ni au journal ; l'adresse ne vit que dans la mémoire de la page. |
| **Transmis à Scaleway** | L'adresse ; l'expéditeur et le nom « Elenchos » ; l'objet ; le corps avec le code ; l'identifiant du projet et la clé d'API ; l'adresse internet du serveur de Scalingo. |
| **Gardé par Scaleway** | Les éléments de `donnees.md`, l. 446. |
| **Base légale** | Contrat (art. 6.1.b) ; intérêt légitime (art. 6.1.f) pour les essais et la trace. Aucune opinion ne passe. Si le seul fait de jouer en révélait une (`donnees.md`, partie 5, question 1), la carte le couvre, puisque « Qui, durée, droits », lisible avant l'accord, nomme Scaleway. |
| **Rôle de Scaleway** | Sous-traitant (art. 28). Accord de protection des données accepté à l'inscription ; téléchargeable dans Settings › Organization contracts ; daté du jour de création du compte. Conditions propres au service : non lues. |
| **Durée** | Comme `donnees.md`, l. 414 et l. 446 ; borne : partie C. |
| **Destinataires** | Scaleway et Scalingo, sous-traitants. La messagerie choisie par le joueur reçoit le message : c'est son service à lui. Aucun agent (D-048). |
| **Transfert hors de l'Union** | Aucun chez Scaleway : Paris, pas de sous-traitant propre au service. La messagerie du joueur peut être hors d'Europe : question à l'avocat. |
| **Sécurité** | HTTPS, aucune redirection suivie, 15 secondes au plus. Clé d'API au seul droit `TransactionalEmailEmailApiCreate`. 3 codes par quart d'heure, 5 essais. Une adresse inconnue reçoit la même réponse, et aucun e-mail. Domaine vérifié (SPF, DKIM). |
| **Prestataire** (P-12) | Scaleway SAS, Paris ; contrôle : groupe Iliad (de mémoire). Machines : `fr-par`. Vérifié le 26 décembre 2026 sur la documentation officielle (dépôt `scaleway/docs-content`) ; site et documents PDF non lus. |
| **Sources** | D-146 ; D-110 point 1 ; P-01, P-41 ; `email.ts`, `connexion.ts`, `config.ts` (l. 337), `menage.ts` ; `rapports/email-scaleway-sources.md`. |

## Décisions touchées

- **D-146 point 1** : appliqué (la fiche avec six types, les notes, les lignes).
- **D-143 point 3** : le texte des notes est modifié (l'étape 3, les en-têtes, les tailles). D-117 point 4 d et D-077 point 6 tiennent.
- **D-110 point 1** : appliqué.
- **D-045 point 1 et D-077 point 7** : tiennent. Aucune adresse dans la base. Se servir de la trace de Scaleway pour prévenir avant un effacement serait un nouvel usage.
- **D-061 et D-079 point 2** : tiennent. La carte ne change pas, et personne n'a d'accord à redonner.
- **D-094 point 1** : le code arrive aussi dans Chrome, comme prévu ; R-G2 est à aligner.
- **D-048 et D-052 point 3** : aucune capture de l'écran des envois de Scaleway.
- **D-102 point 3** : le ticket mensuel est un geste du porteur ; il lui est proposé par QCM.
- **D-076 point 3** : l'annuaire public du domaine est à vérifier avant l'achat.
- **D-063** : 0 € ; le 1 € bloqué sur la carte puis rendu est le point de Back-end.

Documents d'équipe touchés :
- `mots-jeu-entier.md` : 10.2 (lignes posées d'un coup ; 48 heures au lieu de 24 ; « pour nous » au lieu de « que pour cet envoi »), 10.4 (la durée est lue), 11.1 (point 1 de l'ordre) et 11.2 ;
- `chemin-app-store.md`, partie 7.

## Limites

- **Les tailles sont calculées à la main** (la base mesurée, plus 20 octets). Il faut les remesurer avec un outil après collage.
- **Juridique n'est pas avocat.** Le repère de la CNIL, l'article 49.1.b et les critères d'Apple sont cités de mémoire.
- **Non lus** : les conditions propres au service de Scaleway et sa politique contre le spam. Un effacement mensuel par date n'est pas confirmé.
- **À surveiller chez le relecteur.** Après « Tout effacer », une connexion par e-mail n'envoie aucun code, c'est voulu. Il peut le prendre pour une panne.
- **À essayer** : l'iPhone propose-t-il le code sans qu'il soit dans l'objet ?
- **À tester avec de vraies personnes** : « La base du jeu ne garde jamais ton adresse ; le service … en garde une trace » rassure-t-elle, ou inquiète-t-elle ?
