# La sortie sur l'App Store : les textes juridiques et les réponses à Apple

*21 décembre 2026. Juridique, avec UX pour les mots à l'écran. Application de D-075 (publication en nom propre, sans la mise à niveau d'avant le public). Non relu : à passer par Cohérence puis par le Vérificateur avant d'aller au porteur. Aucun fichier du code n'est modifié ici.*

*Juridique n'est pas avocat. Ce document rend la publication aussi sûre et honnête que possible sans frais. Il ne remplace pas la relecture que D-044 prévoyait et que D-075 reporte.*

**Comment lire les sources.** « Vérifié » : lu ce jour sur une page d'Apple (liste en fin de document). « Recherche » : relevé par un moteur de recherche, sans la page d'origine. « De mémoire » : non revérifié. Légifrance, la CNIL et les sites d'avocats sont hors du réseau de cette session : aucun texte de loi n'a pu être lu à la source.

**En bref.**
- La carte d'accord et « Qui, durée, droits » sont réécrites pour un jeu sans date de fin. Elles décrivent le jeu entier, mises à jour des deux premières semaines comprises : la carte n'aura pas à changer une deuxième fois. Chaque changement de la carte oblige chaque joueur à redonner son accord.
- Trois promesses demandent un peu de code avant d'être vraies dans la durée (partie 2.3) : l'effacement après 12 mois sans ouverture, la fin du plafond « fin du test » des sessions, et le ménage du journal des effacements.
- Pour Apple, deux faits nouveaux. Sa règle d'âge vous **oblige** à afficher au moins 16+ si le jeu garde « 15 ans et plus ». Et ses règles sur le contenu des joueurs (1.2) et sur l'iPad (2.4.1, de mémoire) sont deux causes de refus possibles, indépendantes de la règle 5.1.1 (ix).
- Deux choix vous reviennent, en fin de document : l'âge minimum, et la façon de faire connaître le jeu jusqu'au second tour.

---

## 1. La carte d'accord, version publique

### 1.1 Le texte, prêt à poser

Elle remplace la carte de test de D-061. Ce qui change :
- la dernière ligne (« Version de test… Tout peut être effacé à la fin ») devient le nom de qui publie le jeu ;
- « Ton portrait se dessine » devient une phrase qui dit qui voit ce portrait ;
- une phrase couvre les totaux sans nom tirés des réponses.

> **Avant ta première réponse**
>
> Tes réponses révèlent tes opinions politiques. Elles servent au jeu : le lendemain, ton cercle essaie de deviner qui a répondu quoi. À 18h, il découvre lesquelles étaient de toi. Elles dessinent aussi ton portrait, que ton cercle voit.
>
> Seul ton cercle les voit, et tes trois premières vont aussi aux proches que tu invites. Ailleurs, elles ne comptent que dans des totaux sans nom. Elles ne sont jamais vendues, ni confiées à une IA. Tu peux tout effacer, quand tu veux.
>
> Elenchos est publié à titre personnel par {responsable}.
>
> [ J'ai 15 ans ou plus, j'accepte ] · [ Non merci ] · Qui, durée, droits

- **Le bouton** dépend du choix 1, en fin de document : « J'ai 18 ans ou plus, j'accepte » si vous retenez 18 ans.
- **Le blanc `{responsable}`** est le réglage RESPONSABLE (prénom et nom), saisi chez l'hébergeur. Il n'est jamais écrit dans le dépôt (`jeu/src/serveur/accord.ts`).
- **Longueur** : 88 mots, contre 72 pour la carte de test. Trois ajouts courts, chacun nécessaire.

**Pourquoi ces trois changements.**
- **« que ton cercle voit »** : un accord explicite (RGPD, art. 9.2.a) n'est éclairé que si l'on sait qui verra les données. Or le portrait est un profil politique, montré à des proches. « Ton portrait se dessine » ne le disait pas à un lecteur neuf.
- **« Ailleurs, elles ne comptent que dans des totaux sans nom »** : la part de « aucune » (D-027) et les trois comptes du réglage (D-052, point 2) sont calculés à partir des réponses. Ils ne sont pas encore calculés (D-066, point 2 ; D-075). L'accord doit pourtant les couvrir dès maintenant. Sinon, le jour où on les allume, il faudrait une nouvelle carte, et l'accord de tous à redonner.
- **« ni confiées à une IA »** : c'est la garantie de D-043 (point 3) et de D-057 (point 5). Elle rassure là où l'inquiétude naît, puisque le jeu dit plus loin que ses textes sont rédigés avec une IA.

**Deux mots manquants de la carte**, qui bloquent la fabrication pour Apple tant qu'ils valent `A_ECRIRE` (`jeu/public/textes/entree.js`).
- **`carte.apresRefusAvecSession`** : la personne a déjà un compte et refuse une nouvelle version de la carte. Proposition : « D'accord. Sans ton accord, tu ne peux plus répondre. Tes réponses déjà données restent dans ton cercle tant que tu ne les effaces pas : Moi › Réglages › Tout effacer. »
- **`carte.droitsAVenir`** : sans objet depuis que « Qui, durée, droits » existe dans l'application. C'est à Front-end de le retirer, ou de le remplacer par le lien.

### 1.2 Où vit l'ancien texte (rien n'est modifié ici)

| Fichier | Ce qu'il contient | À faire |
|---|---|---|
| `jeu/src/serveur/accord.ts`, `TEXTE_CARTE` | le titre et les trois paragraphes, dont « Version de test, tenue par {responsable}. Tout peut être effacé à la fin. » | Remplacer les paragraphes. L'empreinte change, ce qui crée une version marquée « nouvel accord » (P-34) : chaque compte redonne son accord avant sa réponse suivante. C'est voulu. |
| `jeu/public/textes/entree.js`, `carte` | « J'ai 15 ans ou plus, j'accepte » ; les deux mots `A_ECRIRE` | Le bouton suit le choix 1 ; les deux mots suivent 1.1. |
| `jeu/public/ecrans/entree.js`, ligne 224 | un commentaire qui cite le bouton | Suit le bouton. |
| `jeu/tests/socle/entree.test.ts`, ligne 157 | le troisième paragraphe attendu | Suit le texte. |
| `jeu/tests/navigateur/entree.test.ts`, lignes 32, 112, 115, 195 et 230 | « Version de test, tenue par Prénom Nom. » et le bouton | Suivent le texte. |
| `docs/etape-6/contenu-test.md`, annexe, N5 ; `docs/onboarding.md`, étape 3 | les versions précédentes | À marquer « remplacé par la version publique ». |

---

## 2. « Qui, durée, droits », version publique

### 2.1 Le texte, prêt à poser

Il garde la forme que lit le serveur : un titre, trois lignes « En bref », puis des sections faites d'un titre et de lignes (`REGLAGES.n6`, `jeu/public/textes/reglages.js`). Le même texte est publié à `/confidentialite` (travail 2-10). Les blancs restent les trois réglages déjà prévus : `{responsable}` (prénom et nom), `{prenom}` et `{contact}`. Les lignes entre crochets ne se posent que si leur condition est remplie.

Changements de forme, à la demande d'UX : aucun pronom pour le porteur (« C'est lui qui décide » devient « C'est {prenom} qui décide »), et aucune marque de genre pour le joueur (D-011).

**Titre** : Qui, durée, droits

**En bref**
1. Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit.
2. Elles sont gardées tant que ton compte existe. Tu peux tout effacer quand tu veux : Moi › Réglages › Tout effacer.
3. Elenchos est publié à titre personnel par {responsable}. Une question : {contact}.

**Qui**
- Elenchos est un jeu gratuit, publié à titre personnel par {responsable}. C'est {prenom} qui décide de ce que deviennent tes données, et qui en répond. Contact : {contact}.
- Ce texte est aussi publié sur le site d'Elenchos : c'est la politique de confidentialité du jeu.
- S'il change sur un point important, tu le verras dans le jeu avant que le changement s'applique. Si le changement touche à l'usage de tes réponses, on te redemandera ton accord.
- Si Elenchos passe un jour à une association ou à une société, on te le dira avant, et on te redemandera ton accord.

**Pourquoi**
- Tes données ne servent qu'à ce qui suit, et à rien d'autre.
- Faire tourner le jeu. Pour tes réponses, c'est avec ton accord, donné sur la carte avant ta première réponse : sans cet accord, tu ne peux pas jouer. Ton compte, lui, est nécessaire pour te fournir le jeu.
- Protéger le jeu, et compter des gestes pour savoir s'il marche. Ces deux usages reposent sur notre intérêt légitime, c'est-à-dire un besoin raisonnable du jeu qui ne passe pas avant tes droits. Tu peux refuser qu'on compte tes gestes : Moi › Réglages › Compter mes gestes.
- Plus tard, quand les joueurs seront assez nombreux : deux sortes de totaux sans nom, tirés des réponses et couverts par ton accord. D'abord la part de « aucune de ces raisons » sur chaque texte, pour repérer un texte mal écrit. Ensuite, sur tous les joueurs à la fois, combien ont un curseur net, un tempérament ou un Pas de Côté, pour régler les seuils du jeu. Ces totaux ne sont pas encore calculés.
- Ton portrait est calculé par le jeu à partir de tes réponses. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui.
- Rien d'autre : tes données ne sont ni vendues, ni louées, ni utilisées pour de la publicité ou pour une autre activité. Elenchos n'a pas de publicité.

**Ce qui est gardé**
- Ton pseudo, et le nom de tes cercles.
- Une empreinte de l'identifiant que donne Apple ou Google, ou de ton adresse e-mail si tu choisis le code par e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l'identifiant. L'adresse e-mail elle-même n'est jamais gardée.
- Ton accord : sa date et la version de la carte.
- Tes réponses (chiffrées), tes devinettes, tes points, tes titres du dimanche, et Le Sans-Faute si tu l'obtiens.
- Tes tempéraments, ton Pas de Côté s'il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens).
- Si tu l'acceptes, l'adresse technique où ton iPhone reçoit le message de 18h.
- Ce que tu fais dans le jeu (quand tu joues, si le message est arrivé) sert aussi à des totaux, jamais ce que tu réponds.
- Jamais ton nom, ta photo, ta date de naissance, ta localisation ni ton numéro de téléphone.
- Si tu t'arrêtes avant de créer ton compte, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant.

**Qui voit quoi**
- Le lendemain de ta réponse, des proches de ton cercle la voient sur une carte, sans ton nom, et essaient de deviner qu'elle est de toi. À 18h, ils découvrent si c'était toi.
- Si un proche te désigne alors que vous aviez donné exactement la même réponse, il l'apprend aussi.
- À 18h, ton cercle voit aussi la répartition des réponses du cercle sur le texte, c'est-à-dire combien ont choisi chaque position, sans les noms. Dans un petit cercle, elle peut laisser deviner qui a dit quoi, ou qui n'a pas répondu.
- Ton cercle voit si tu as déjà joué dans la journée, et les titres du dimanche.
- Ton cercle voit ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d'après tes réponses déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l'annonce d'un « Pas de Côté » sur ce texte.
- Tes trois premières réponses : si tu es la première personne à rejoindre un cercle, la personne qui t'invite les devine à son tour, puis les découvre. Tant que le cercle a moins de trois membres, elle apprend aussi combien des siennes tu as trouvées. Quand tu invites quelqu'un, tu lui envoies les tiennes : il les découvre avant d'entrer dans le cercle.
- Si tu es dans plusieurs cercles (trois au plus), chacun voit la même chose de toi, séparément. Rien n'est jamais additionné ni partagé entre deux cercles.
- [Quand « Quitter un cercle » est dans l'application] Si tu quittes un cercle, tes réponses n'y apparaissent plus. Tes titres du dimanche y restent, sous « un ancien membre ».
- Personne d'autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse. La base n'est ouverte que pour réparer une panne, ou pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu.
- Ce que ton cercle a vu, il l'a vu : effacer ne l'enlève ni des mémoires ni des captures d'écran.

**Ce qu'on compte**
- Des gestes, en totaux : combien ont fini leur entrée, combien ont joué avant 18h, si le message de 18h est arrivé, si les devinettes sont plus justes que le hasard. Jamais ce que tu réponds.
- [Tant que le jeu ne s'ouvre pas sur iPad] Sur un iPad ou un Mac, où le jeu ne s'ouvre pas, l'application compte seulement qu'elle a été ouverte, sans rien garder de la personne.
- Ces totaux ne sont jamais publiés. {prenom} les lit, et peut en montrer certains aux assistants d'IA qui l'aident à construire le jeu : sans nom ni réponse, et jamais un total qui porte sur moins de dix gestes.
- Les totaux tirés des réponses (voir « Pourquoi ») ne seront calculés qu'au-dessus de 30 joueurs. Ils portent sur tous les joueurs à la fois, jamais par cercle ni par personne, et ne sont jamais publiés.
- Si tu refuses qu'on compte tes gestes (Moi › Réglages › Compter mes gestes), ceux que tu feras ensuite n'entrent dans aucun total. Ce qui avait déjà été compté reste, sans ton nom.

**Combien de temps**
- Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite.
- Si tu n'ouvres pas le jeu pendant 12 mois, ton compte est effacé, comme avec « Tout effacer ». Chaque ouverture remet le compteur à zéro.
- Si tu t'arrêtes avant de créer ton compte : 7 jours. Une invitation vaut 7 jours.
- La trace de chaque message de 18h envoyé est gardée 7 jours. Il n'en reste ensuite qu'un total du jour, sans nom.
- Après un effacement, les copies de secours de l'hébergeur disparaissent en quatre semaines environ. Si l'une d'elles sert après une panne, ton effacement est refait.
- L'hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an (voir « Où, et chez qui »).
- Les totaux, qui ne portent aucun nom, sont gardés sans limite.
- Si Elenchos s'arrête un jour, tout est effacé, et on te prévient dans le jeu au moins un mois avant.

**Tes droits**
- Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C'est immédiat dans le jeu, et c'est aussi la façon de retirer ton accord. Tes titres du dimanche et Le Sans-Faute restent dans l'historique du cercle, sous « un ancien membre ». Le Pas de Côté, lui, est effacé. Les copies de secours suivent (voir « Combien de temps »).
- Si ton compte passe par Apple, « Tout effacer » retire aussi Elenchos de ton compte Apple, quand tu confirmes dans la fenêtre d'Apple. Dans les autres cas, Elenchos reste dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu : compte Google, fenêtre d'Apple fermée, ou compte effacé après 12 mois. Tu peux l'en retirer toi-même : pour Apple, ouvre les Réglages de l'iPhone et cherche « Se connecter avec Apple » ; pour Google, myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.
- Pour voir ou emporter tes données : Moi › Réglages › Emporter mes données. Tu reçois un fichier lisible, et personne d'autre n'ouvre la base pour ça.
- Pour changer ton pseudo : Moi › Réglages › Pseudo.
- Pour toute autre demande, par exemple qu'on limite un usage de tes données, ou qu'on en arrête un autre que le compte de tes gestes : écris à {contact}. Réponse sous un mois. Comme le jeu ne garde pas ton adresse, on pourra te demander de montrer que le compte est bien le tien.
- Si ça ne va pas, tu peux te plaindre à la CNIL, l'autorité française de protection des données (cnil.fr).

**Où, et chez qui**
- Le jeu et tes données sont chez un hébergeur français, Scalingo, sur des serveurs en France. Il ne traite tes données que pour Elenchos, sur nos instructions, selon un contrat qui l'y oblige (RGPD, article 28). Il garde, de son côté, une trace technique des connexions pendant un an (probablement l'adresse internet et l'heure : il ne décrit pas ce qu'elle contient). Ni toi ni nous ne pouvons l'effacer. Elle ne contient aucune de tes réponses.
- Elenchos s'installe depuis l'App Store. Comme pour toute application, Apple sait que tu l'as téléchargée. Il donne à {prenom} des chiffres d'ensemble, sans nom (téléchargements, plantages). Ces chiffres ne viennent que des personnes qui ont accepté, dans les réglages de leur iPhone, de partager leurs données d'analyse avec les développeurs.
- Le message de 18h passe par Apple, sans tes réponses. L'annonce de ton arrivée, faite à la personne qui t'invite, cite ton pseudo, jamais ton score ; Apple peut la lire.
- Pour te connecter, une fenêtre d'Apple ou de Google s'ouvre : c'est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu'un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t'y connectes, jamais ce que tu réponds.
- Ces deux sociétés sont américaines. Ce passage hors d'Europe repose sur la décision de la Commission européenne du 10 juillet 2023, qui reconnaît le cadre de protection des données entre l'Union européenne et les États-Unis.
- Quand Apple vérifie une version du jeu, la personne de chez Apple joue dans un cercle inventé, avec des membres et des réponses inventés : elle ne voit jamais un vrai cercle.
- [Si d'autres personnes que le porteur testent des versions à venir par TestFlight] Si {prenom} t'invite à essayer une version à venir avec TestFlight, l'outil de test d'Apple : Apple lui montre, pour chaque testeur, l'installation, les ouvertures et les plantages, jamais tes réponses. Ce que tu envoies avec le bouton de retour de TestFlight passe par Apple : n'y mets pas de capture qui montre des réponses.
- Aucune de tes réponses, ni rien qui porte ton nom, ne va à une IA. Ni vente, ni publicité.

**Âge** (selon le choix 1)
- *Variante 18 ans* : Il faut avoir 18 ans ou plus pour jouer.
- *Variante 15 ans* : Il faut avoir 15 ans ou plus. Dès 15 ans, tu peux donner ton accord sans tes parents.

**Les textes**
- Les textes, les votes et les noms des députés viennent des données publiques de l'Assemblée nationale. Elenchos n'est pas lié à l'Assemblée nationale.
- Les résumés et les raisons sont rédigés avec une IA, d'après le texte et les débats. Les raisons reprennent des arguments prononcés pendant les débats.
- Une erreur ? Un député cité veut répondre ? Écris à {contact} : la correction est faite et datée.

**Mentions légales** (voir partie 3)
- Éditeur et responsable de la publication : {responsable}, à titre personnel et non professionnel. Contact : {contact}.
- Hébergeur : Scalingo SAS, 13 rue Jacques Peirotes, 67000 Strasbourg, France (RCS Strasbourg 808 665 483).

**Quand la connexion par e-mail s'allume**, deux lignes s'ajoutent, une seule fois.
- Dans « Où, et chez qui » : « Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d'envoi d'e-mails, le temps d'envoyer le code. Le code vaut 15 minutes. Scaleway garde une trace de l'envoi pendant {durée}. » La durée est à vérifier chez Scaleway avant d'allumer la voie (`donnees.md`, carte des données).
- Dans « Combien de temps » : « Une demande de code est gardée 24 heures, pour limiter les essais. »

**Les deux marques `A_ECRIRE` de N6.**
- **`n6.indisponible`** : « Cette page n'est pas encore prête. Réessaie dans un moment. »
- **`n6.miseEnFormeUX`** : le texte ci-dessus est la mise en forme. L'orchestrateur retire la marque après la relecture.

### 2.2 Ce qui change par rapport au texte de test, et pourquoi

| Point | Texte de test | Version publique | Raison |
|---|---|---|---|
| Durée | « au plus jusqu'à la fin du test » | tant que le compte existe ; 12 mois sans ouverture ; 7 jours ; 4 semaines ; un an chez l'hébergeur | D-075 (point 1) : plus de fin de test. D-045 (point 1) : 12 mois. RGPD, art. 5.1.e : chaque donnée a une durée. |
| E-mail avant effacement | non promis | non promis | Infaisable pour aucun compte : l'adresse n'est jamais gardée (P-01, P-30). D-045 le prévoyait. Ne jamais promettre ce qu'on ne peut pas tenir. |
| Arrêt du jeu, changement de responsable | — | prévenu un mois avant ; accord redemandé | Coût nul. C'est l'engagement qui rassure sur un jeu tenu par une personne seule. Il prévoit aussi le cas d'une structure exigée par Apple (D-042, D-043). |
| Engagement « ni vente, ni exploitation, ni publicité » | « Ni vente, ni publicité. » | liste fermée des usages, et « rien d'autre » | D-042, point 2 : liste fermée, écrite dans la politique de confidentialité. C'est ce qui rend l'engagement opposable. |
| Totaux tirés des réponses | absents (non calculés pendant le test) | annoncés, « pas encore calculés » | D-052 (point 2) : à dire dès le premier joueur pour qui ils seront calculés. D-075 les garde éteints tant que les joueurs sont peu nombreux. |
| Profilage | absent | une ligne : aucune décision prise à partir du portrait | RGPD, art. 13 et 22 : le portrait est un profilage, sans effet juridique. Le dire coûte une ligne. |
| TestFlight | canal unique, compteurs par testeur | l'App Store, chiffres d'ensemble ; TestFlight en ligne conditionnelle | D-075 : TestFlight n'est plus l'unique canal. |
| Prestataires | « chez un hébergeur français » | ajout : contrat de sous-traitance (art. 28) | Règle 5.1.1 (i) d'Apple (vérifié) : la politique doit confirmer que les tiers qui reçoivent des données les protègent autant qu'elle. |
| Députés | « Une erreur ? » | ajout : droit de réponse, correction datée ; « pas lié à l'Assemblée » | Les députés sont des personnes concernées, et nommées en pleine campagne (partie 6). |
| Mentions légales | absentes | une section | Partie 3. |

### 2.3 Ce que le code doit faire pour que ces textes restent vrais

Rien de ceci n'est fait ici. C'est à confier à Back-end et Front-end, par ordre d'urgence.

1. **Avant l'envoi à Apple : retirer le plafond « fin du test » des sessions.** Dans la dernière version validée, une session ne dure jamais au-delà du jour `FIN_DU_TEST`, et le serveur refuse de démarrer en ligne sans ce réglage (`DECISIONS-TECHNIQUES.md`, 1.8). Le texte public ne connaît pas de fin. Avec ce plafond, tous les joueurs seraient déconnectés à une date arbitraire. Un changement en cours, non encore validé, rend ce réglage facultatif (`jeu/src/serveur/config.ts`, `sessions.ts`). Il reste à le valider, puis à **ne pas poser** `FIN_DU_TEST` chez l'hébergeur et à retirer l'écran « Le test se termine le … » (`REGLAGES.finDuTest`).
2. **Dans le premier mois : ranger le journal des effacements.** Il garde les identifiants tirés au hasard des comptes effacés pendant la plus longue rotation des sauvegardes, plus 5 jours (P-32). Le ménage ne le fait pas encore (`jeu/src/base/menage.ts`, en tête : « sans objet pendant le test »). Sans cela, ces identifiants restent sans limite.
3. **Avant décembre 2027, au plus tard : l'effacement après 12 mois sans ouverture** (D-045, point 1 ; règle 5). La règle est écrite (`jeu/src/regles/heure.ts`), mais rien ne la déclenche : la base ne garde aucune date de dernière ouverture, et le ménage ne l'applique pas. Il suffit d'une date de dernière ouverture, au jour près, sans heure (minimisation ; esprit de D-066, point 4). Le premier compte à atteindre 12 mois le ferait vers le 22 décembre 2027 : la promesse est tenable si ce code arrive dans l'année. Le faire dans le premier mois est plus sûr.
4. **Les réglages chez l'hébergeur** : RESPONSABLE, RESPONSABLE_PRENOM et RESPONSABLE_CONTACT. Sans eux, la carte n'est pas servie et `/confidentialite` répond « indisponible ».
5. **Les mentions légales** : la section de N6 suffit dans l'application. Sur la page web `/`, le lien « Qui, durée, droits » peut devenir « Qui, durée, droits · Mentions légales ».

**Une recommandation pour vous, gratuite.** L'adresse de contact `{contact}` est le canal de tous les droits des joueurs (« réponse sous un mois », RGPD, art. 12.3). Elle gagne à être une adresse dédiée au jeu : gratuite, distincte de vos adresses personnelle et professionnelle, relevée au moins chaque semaine.

### 2.4 Les autres mots qui disent encore « test »

Pour Front-end, avec une proposition de remplacement. Les tests qui les citent sont à aligner.

| Fichier | Mot actuel | Proposition |
|---|---|---|
| `jeu/public/textes/reglages.js`, `duree` | « Tout est effacé à la fin du test, le {date}. » | « Si tu n'ouvres pas le jeu pendant 12 mois, ton compte est effacé. » (D-045 : la durée est rappelée dans les Réglages) |
| `reglages.js`, `effacer.enDernier` ; `compte.js`, `effacer.apres` | « …et arrêter le test dans TestFlight. » | « Tu peux aussi supprimer l'application de ton iPhone. » |
| `reglages.js`, `finDuTest` | l'écran de fin du test | à retirer (2.3, point 1) |
| `accueil.js`, `texte` ; `pages.js`, `publique.invitation` | « Pendant le test, on entre seulement par invitation. » | « On entre par l'invitation d'un proche. Tu en as reçu une ? Touche son lien. » (sur la page web : la première phrase seule) |
| `pages.js`, `sansApplication` ; `src/serveur/pages.ts`, `LIEN_TESTFLIGHT` | les trois gestes de TestFlight | installer Elenchos depuis l'App Store, puis toucher de nouveau le lien (mots d'UX ; lien vers l'App Store posé par le serveur) |
| `jeu/src/base/carte.ts`, lignes 71, 79 et 239 | « au plus jusqu'à la fin du test » | les durées de 2.1 |
| Tests : `tests/navigateur/reglages.test.ts` (103, 272), `tests/navigateur/compte.test.ts` (245), `tests/socle/pages-sans-base.test.ts` (157), `tests/socle/serveur-http.test.ts` (171 à 181), `tests/socle/preparation-sans-base.test.ts` (80), `tests/socle/reglages.test.ts` (114) | les mots ci-dessus et la fin du test | à aligner |
| Documents : `docs/etape-6/donnees.md` (en-tête, partie 4) ; `jeu/CONTRAT.md` (lignes 107, 418, 465, 771) | « au plus jusqu'à la fin du test » | à mettre à jour par l'orchestrateur, avec une entrée du journal |

---

## 3. Les mentions légales

**Le texte.** La loi pour la confiance dans l'économie numérique (LCEN) oblige qui publie un service en ligne à dire qui il est. Une application dont les textes sont lus par le public en est un. Les articles ont été renumérotés par la loi SREN du 21 mai 2024 : l'ancien article 6, III est devenu, selon les résumés de recherche, l'article 1-1. Le numéro exact n'a pas pu être vérifié sur Légifrance. Le fond, lui, n'a pas changé, d'après les mêmes résumés.

| Ce que la loi demande | Éditeur professionnel | Éditeur non professionnel (votre cas, si les conditions plus bas tiennent) | Ce que je recommande |
|---|---|---|---|
| Nom et prénom | obligatoire | peut rester anonyme, à condition que l'hébergeur ait son identité (c'est le cas : votre compte Scalingo est à votre nom) | **publier** : votre nom est déjà public par ailleurs (partie « Pourquoi c'est la même chose » plus bas) |
| Adresse du domicile | obligatoire | non obligatoire | **ne pas publier** |
| Téléphone | obligatoire | non obligatoire | **ne pas publier** |
| Adresse e-mail | obligatoire | non obligatoire au titre de la LCEN, mais obligatoire au titre du RGPD (art. 13.1.a : les coordonnées du responsable) | **publier** `{contact}` |
| Responsable de la publication | obligatoire (loi du 29 juillet 1982, art. 93-2, de mémoire) | couvert par l'anonymat permis | **publier** : c'est vous, et cela situe le droit de réponse |
| Hébergeur : nom, adresse, téléphone | obligatoire | seul élément obligatoire pour qui reste anonyme | **publier** nom et adresse. Le téléphone de Scalingo ne figure pas sur sa page légale (recherche) : à recopier de scalingo.com s'il existe. |
| Numéro RCS, TVA | si inscrit | sans objet | sans objet |

**Pourquoi l'anonymat ne vous sert à rien ici.** Trois lieux montrent déjà votre nom :
- l'App Store affiche le nom légal d'un développeur individuel comme vendeur (de mémoire) ;
- le RGPD impose l'identité du responsable dans la politique de confidentialité ;
- vous avez choisi d'être nommé sur la carte (D-061, point 1).

Publier votre nom comme éditeur ne coûte donc rien de plus. Votre adresse et votre téléphone, eux, peuvent rester privés.

**« Non professionnel » : les conditions.** C'est une hypothèse, à confirmer par vous. Elle tient si trois conditions sont remplies :
- vous publiez Elenchos hors de votre métier ;
- le jeu ne rapporte rien : ni publicité, ni achat, ni abonnement ;
- vous n'agissez pas pour le compte d'une entreprise.

La « contribution libre » prévue à l'ouverture (D-042, point 3) pourrait la fragiliser : il faudra revoir ce point ce jour-là.

**La sanction**, si les mentions manquent : jusqu'à un an d'emprisonnement et 75 000 € d'amende pour une personne physique, dans l'ancienne rédaction (de mémoire, peut-être modifiée en 2024). Le risque est nul si la section est posée.

**À ajouter, pour la réutilisation des données de l'Assemblée** : la mention de la source (« données publiques de l'Assemblée nationale »), déjà dans « Les textes ». La licence de ces données est, de mémoire, la Licence Ouverte. Elle demande de citer la source, et la date de mise à jour si on l'a. Contenu le vérifiera sur data.assemblee-nationale.fr.

---

## 4. Les réponses aux questionnaires d'App Store Connect

### 4.1 « App Privacy » (la fiche de confidentialité)

Les définitions ont été lues ce jour sur la page d'Apple (vérifié).

Trois règles d'Apple décident de presque toutes les réponses :
- « collecter », c'est envoyer une donnée hors du téléphone et la garder au-delà du temps de la requête ;
- une donnée personnelle au sens du RGPD compte comme « liée à la personne », même sous un identifiant tiré au hasard ou une empreinte. C'est notre cas partout ;
- une adresse e-mail en empreinte reste une « Email Address ».

**Première question** : « Do you or your third-party partners collect data from this app? » → **Yes**.

| Type de donnée chez Apple | Ce que c'est chez nous | Collectée ? | Liée à la personne | Suivi (« tracking ») | Usages à cocher |
|---|---|---|---|---|---|
| **Sensitive Info** | position et raison de chaque réponse (opinions politiques) | **Oui** | **Oui** | Non | **App Functionality**. Ajouter **Analytics** le jour où la part de « aucune » ou les trois comptes du réglage sont allumés. |
| **User Content › Gameplay Content** | devinettes, points, titres, nom du cercle, défi d'entrée | **Oui** | **Oui** | Non | **App Functionality** |
| **Identifiers › User ID** | pseudo, identifiant tiré au hasard, empreinte de l'identifiant Apple ou Google | **Oui** | **Oui** | Non | **App Functionality** |
| **Identifiers › Device ID** | jeton d'appareil d'Apple pour le message de 18h | **Oui** (choix prudent : Apple ne dit pas si un jeton de notification compte) | **Oui** | Non | **App Functionality** |
| **Usage Data › Product Interaction** | « déjà vu », écran Répondre ouvert, manche validée, verrou des joueurs distincts, message reçu, durée de l'écran de la raison | **Oui** | **Oui** (plusieurs lignes sont rangées sous le joueur) | Non | **App Functionality**, **Analytics** |
| **Contact Info › Email Address** | empreinte de l'adresse (voie e-mail) | **Non dans la première version** : la voie e-mail est éteinte, et Apple comme Google ne donnent que l'identifiant (P-03) | — | — | Le jour où la voie e-mail s'allume : Oui, liée, App Functionality. **La fiche doit être mise à jour avant.** |
| **Diagnostics** | rien : aucun outil de plantage dans l'application, aucune route d'erreur vers le serveur | **Non** | — | — | Apple dit qu'on n'a pas à déclarer ce qu'Apple collecte lui-même (vérifié), donc pas les rapports de plantage qu'il recueille |
| Contact Info (nom, téléphone, adresse), Health, Financial, Location, Contacts, Photos, Audio, Browsing, Search, Purchases, Other Data | — | **Non** | — | — | — |

- **« Data Used to Track You »** : aucune. Aucune donnée n'est liée à des données de tiers pour la publicité, ni donnée à un courtier en données (définition vérifiée). Aucune demande de suivi (ATT) n'est nécessaire.
- **L'adresse internet** n'est pas déclarée. Notre programme ne la garde pas (P-07, P-08), et Apple dit qu'une adresse internet envoyée sans être gardée n'a pas à l'être (vérifié). Scalingo garde sa propre trace un an, pour ses obligations ; « Qui, durée, droits » le dit. Si Apple pose la question, c'est la réponse à donner.
- **Privacy Policy URL** : `https://{adresse publique}/confidentialite`. Aujourd'hui, c'est l'adresse de Scalingo. Elle se change dans App Store Connect quand le domaine arrive (de mémoire, sans nouvelle version).

**Ce que la fiche affichera**, en clair. « Données liées à vous : Informations sensibles, Contenu utilisateur, Identifiants, Données d'utilisation. Données utilisées pour vous suivre : aucune. » C'est exact, et c'est le prix honnête d'un jeu sur les opinions. La carte et la promesse « jamais vendues » font le contrepoids.

### 4.2 Le classement par âge

Le questionnaire actuel, et les âges qu'il produit (4+, 9+, 13+, 16+, 18+), ont été lus sur la page d'Apple (vérifié). Elle ne donne ni les mots exacts des questions ni la liste exacte des réponses possibles ; je suppose « None / Infrequent / Frequent » et « Yes / No ».

| Rubrique | Question | Réponse | Pourquoi |
|---|---|---|---|
| In-App Controls | Parental Controls | No | — |
| | Age Assurance | No | « J'ai 15 ans ou plus » est une déclaration, pas une vérification de l'âge. |
| Capabilities | Unrestricted Web Access | No | Le seul lien sort vers le site de l'Assemblée, dans Safari. |
| | User-Generated Content | **Yes** | Le pseudo et le nom du cercle, écrits par les joueurs, sont vus par d'autres. Réponse honnête (voir aussi la règle 1.2, partie 5). |
| | Social Media | No | Pas de fil, pas de profil public, rien hors des cercles. |
| | Messaging and Chat | No | — |
| | Shared Location | No | — |
| | Advertising | No | — |
| Mature Themes | Profanity or Crude Humor | None | — |
| | Horror/Fear Themes | None | — |
| | Alcohol, Tobacco, or Drug Use or References | **Infrequent** | De vrais textes de loi peuvent traiter du tabac, de l'alcool ou des drogues. Réponse prudente. |
| | Dating and Relationships | None | — |
| Medical or Wellness | Medical or Treatment Information | **Infrequent** | Des textes sur la santé ou la fin de vie sont plausibles. |
| | Health or Wellness Topics | Infrequent | Même raison. |
| Sexuality or Nudity | toutes | None | — |
| Violence | toutes | None | Un résumé de loi pénale ne montre pas de violence. |
| Chance-Based Activities | Gambling, Simulated Gambling, Contests, Loot Boxes | None / No | Les titres du dimanche ne sont pas un concours à lot. |

- **Âge calculé : 13+**, à cause des deux réponses « Infrequent » marquées en gras (définitions d'Apple, vérifié).
- **Il faut ensuite forcer un âge plus élevé.** Apple, mot pour mot : « If your app has a EULA with minimum age requirements that exceed the rating that Apple calculated, you must override to a rating that adheres to the requirements » (vérifié). Notre âge minimum (15 ou 18 ans) dépasse 13 ans. Donc, dans « Age Categories and Override », choisir **« Override to Higher Age Rating »** :
  - **18+** si vous retenez 18 ans ;
  - **16+** si vous gardez 15 ans : c'est le premier âge d'Apple qui ne descend pas sous 15 ans.
- **« Made for Kids »** : non.

**Ma recommandation sur l'âge minimum : 18 ans pour cette première version, jusqu'à la relecture d'un avocat.** C'est le choix 1, en fin de document. Trois raisons :
- **Le risque.** Un adolescent dans un cercle familial livre à ses parents un profil de ses opinions politiques. C'est le point 4 de l'analyse d'impact (`donnees.md`, partie 6), dont la parade n'a jamais été conçue. La CNIL est particulièrement attentive aux données des mineurs.
- **Le sens de la réversibilité.** Passer de 18 à 15 ans plus tard ne demande rien. Passer de 15 à 18 ans oblige à effacer des comptes.
- **La cohérence avec Apple.** 18 ans partout : rien à expliquer, alors que 15 ans dans le jeu et 16+ sur l'App Store se contredisent un peu.

Le coût est réel : les cercles familiaux avec des adolescents de 15 à 17 ans attendent. Et cela revient sur votre choix de D-058 (point 4), fait pour un test privé.

### 4.3 Le statut de « commerçant » dans l'Union européenne (DSA)

Ce qu'Apple écrit (vérifié) :
- un « trader » est une personne qui agit pour les besoins de son commerce, de son entreprise, de son artisanat ou de sa profession ;
- les indices sont les revenus de l'application (achats, payante ou avec publicité), la publicité, une inscription à la TVA, un lien avec son métier ;
- un amateur qui publie « sans intention de commercialiser » peut ne pas en être un ;
- c'est au développeur de juger.

**Recommandation : « This is not a trader account »**, si l'hypothèse de la partie 3 tient (hors de votre métier, rien ne rapporte). Les conséquences, d'après la page d'Apple :
- aucune coordonnée à donner ;
- les joueurs de l'Union sont informés que le droit de la consommation propre aux commerçants ne s'applique pas entre vous et eux. C'est sans effet pour un jeu gratuit ;
- l'application reste distribuée dans l'Union. La page d'Apple ne le dit pas mot pour mot ; c'est ma lecture, de mémoire.

**Si vous vous déclariez commerçant**, Apple publierait sur la fiche de l'App Store une adresse, un téléphone et un e-mail, vérifiés. Pour un particulier, c'est son domicile, ou une boîte postale avec un justificatif.

**À revoir** si une contribution libre, une publicité ou un achat apparaissent (D-042, point 3).

### 4.4 Le chiffrement

- Le fichier `jeu/ios/App/App/Info.plist` porte déjà `ITSAppUsesNonExemptEncryption = false`. App Store Connect ne posera donc pas la question à chaque version.
- **Si elle est posée**, la réponse est : l'application n'utilise que le chiffrement fourni par le système d'Apple (connexion HTTPS, trousseau). Choisir « None of the algorithms mentioned above », c'est-à-dire ni algorithme propre, ni algorithme standard embarqué hors du système (de mémoire pour les mots exacts).
- Le chiffrement des réponses se fait sur le serveur (P-02), pas dans l'application. Il n'entre pas dans cette déclaration.
- Aucune déclaration française n'est alors demandée (de mémoire).

### 4.5 Deux questions de plus, rapides

- **« Content Rights »** : « Does your app contain, show, or access third-party content? » → **Yes**, puis « I have the necessary rights ». Les textes et les votes sont des données publiques de l'Assemblée, réutilisables avec la source citée (licence de mémoire, partie 3).
- **Fiche de l'App Store** : aucun logo de l'Assemblée. Ajouter à la description « Elenchos n'est pas lié à l'Assemblée nationale. » Aucun nom de député ni de candidat sur les captures (partie 6).

---

## 5. Les notes au relecteur d'Apple

À coller dans « App Review Information › Notes ». Le lien vient de `node outils/lien-relecture.ts`, chez l'hébergeur (rapport 2-10). Les coordonnées de contact demandées à côté (nom, téléphone, e-mail) ne sont vues que par Apple.

> **What Elenchos is**
> Elenchos is a daily game for small private circles of friends or family (3 to 10 people). It is invitation-only: a player joins through a link received from a member. Each day the app shows one real bill or amendment voted by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members try to guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle every day at 6:00 pm Paris time (17:00 UTC; 9:00 am Pacific Time in winter). The app is in French and is designed for iPhone.
>
> **How to review**
> 1. Open this review link on the review iPhone: {REVIEW_LINK}. Please tap it from Notes or Messages so that it opens the app; typed into Safari's address bar, it opens the web page instead. It works several times and stays valid for 30 days.
> 2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. You then join "Cercle de démonstration", a demo circle whose four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
> 3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed.
> 4. You can then guess the demo members' answers from the previous day and answer today's text. The reveal appears at 6:00 pm Paris time.
> 5. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). Review accounts and their demo circles are also erased automatically within 30 days.
>
> **About guideline 5.1.1(ix)**
> Elenchos is published by an individual developer, in their own name. Political opinions are the substance of the game. They are collected only after an explicit consent card shown before the first answer. They are visible only inside the player's own circles, are never sold or shared with third parties, are never used for advertising or sent to any AI service, and are stored encrypted on a server in France. Players can erase everything at any time from within the app. There are no ads, no in-app purchases and no tracking. The bill summaries are written with the help of AI from the official texts and debates; the app says so.
>
> Contact: {contact}

Trois remarques.
- **Rien de faux.** Chaque phrase est tenue par le code ou par une décision :
  - lien de relecture, cercle de démonstration et effacement à 30 jours : D-065 (point 3), P-19 a, rapport 2-10 ;
  - réponses chiffrées : P-02 ;
  - aucune IA : D-043 ;
  - « Tout effacer » : P-38.
- **« designed for iPhone »** reste vrai, que l'iPad soit réglé ou non. Mais si l'application refuse toujours de s'ouvrir sur un iPad, il faut le dire au relecteur, qui teste parfois sur iPad. Ajouter alors : « On iPad, the app shows a notice that the game is iPhone-only. » C'est un risque de refus (partie « Limites »).
- **Les champs « Sign-in information »** : un compte est nécessaire, mais le relecteur le crée lui-même avec Sign in with Apple. De mémoire, Apple accepte que ces champs renvoient aux notes. À vérifier au moment de remplir.

---

## 6. La période électorale : ce qui change avec une publication ouverte à tous

Avis du 20 décembre (`rapports/periode-electorale-juridique.md`), repris pour le public, en dix lignes.

1. **Le droit applicable ne change pas de nature.** Ce n'est pas un sondage : aucun chiffre hors d'un cercle, jamais plusieurs cercles additionnés. Ce n'est pas de la propagande : des textes déjà votés, des arguments des deux côtés, aucun appel au vote. Ce n'est pas l'affaire de l'Arcom : ce n'est pas un service audiovisuel. Mais l'argument « jeu privé de 20 à 30 personnes » tombe : n'importe qui peut télécharger. Ce qui reste privé, c'est chaque cercle.
2. **Garde-fou 1** (pas de surcouche présidentielle, §11.7) : inchangé, jusqu'au second tour.
3. **Garde-fou 2** (aucun candidat officiel cité, de la publication de la liste, vers la mi-mars, au second tour) : inchangé. Il s'étend à la fiche de l'App Store et aux captures : aucun député, aucun candidat, aucun parti, aucune couleur de parti.
4. **Garde-fou 3** (textes éloignés des thèmes de campagne les deux week-ends de vote, samedi compris) : inchangé.
5. **Garde-fou 4** (consigne aux testeurs) : sans objet, faute de testeurs. Il est remplacé par la ligne de N6 sur les captures, et par l'absence de toute capture du jeu réel dans la communication.
6. **Nouveau, la communication** : jamais « sondage », « intention de vote » ni « présidentielle » dans la fiche et les messages. Aucune publicité ciblée sur des centres d'intérêt politiques (règlement sur les services numériques, art. 26.3, et règlement 2024/900 sur la publicité politique, de mémoire). Jusqu'au 2 mai, le choix 2 vous revient.
7. **Nouveau, les erreurs** : une erreur de l'IA sur un député devenu candidat ou porte-parole pèse plus lourd. Correction datée dans les 24 heures, et droit de réponse honoré.
8. **Nouveau, l'analyse d'impact** : elle devient la parade principale (risque 2, partie 7), parce qu'une fuite en pleine campagne est le pire scénario.
9. **Dates** : premier tour le 18 avril 2027, second le 2 mai (annoncées, encore modifiables ; recherche du 20 décembre). Elles restent un simple réglage.
10. **Conclusion** : les quatre garde-fous restent nécessaires, mais ne suffisent plus seuls. Deux changent (2 et 4), trois s'ajoutent (6 à 8), et aucun ne coûte d'argent.

---

## 7. Les trois risques juridiques qui restent, classés

1. **Une fuite des réponses.** Des opinions politiques de familles, en campagne, à votre nom : sanction de la CNIL et réparation due à chaque joueur (RGPD, art. 82). *Sans frais* :
   - double vérification sur Scalingo, GitHub et Apple ;
   - les clés gardées hors ligne (P-02) ;
   - la demi-page « si les données fuient » (CNIL sous 72 heures, art. 33) prête avant le premier joueur (D-066) ;
   - aucune sauvegarde manuelle ;
   - jamais de capture du vrai jeu envoyée aux agents.
2. **Une plainte ou un contrôle de la CNIL sur la conformité.** Le traitement est à risque élevé : opinions politiques, profilage, peut-être des mineurs. Il tourne sans analyse d'impact (art. 35) ni registre des traitements (art. 30), tous deux obligatoires ici (de mémoire, critères du G29). *Sans frais* :
   - écrire l'analyse d'impact avec l'outil gratuit de la CNIL (PIA). L'équipe la prépare depuis `donnees.md`, parties 4 et 6 ; vous la signez ;
   - tenir le registre : la carte des données en est la base ;
   - 18 ans (choix 1) ;
   - tenir chaque durée promise (partie 2.3).
3. **Diffamation ou droit de réponse.** Un résumé ou une raison rédigés avec une IA peuvent déformer la position d'un député nommé à 18h, peut-être candidat (loi de 1881 ; LCEN, droit de réponse ; D-044, point 1). *Sans frais* :
   - seulement des arguments réellement prononcés ;
   - le garde-fou 2 ;
   - le contact visible dans « Les textes » ;
   - un erratum daté dans les 24 heures, et le retrait du texte des portraits (règle 20, P-04 a).

Hors classement, parce qu'ils ne sont pas juridiques au sens strict :
- le refus d'Apple au titre de la règle 5.1.1 (ix) (D-042, D-075) ;
- le nom Elenchos, non vérifié (D-047), qui pourrait devoir changer.

---

## Les deux choix qui vous reviennent (QCM)

**Choix 1. « Pour la version publique, quel âge minimum pour jouer ? »** D'où vient la question : la carte d'accord (partie 1) et le classement de l'App Store (4.2). Elle revient sur D-006 et D-058 (point 4), décidés pour un test privé.
- **18 ans et plus, jusqu'à la relecture d'un avocat (Recommandé)** : la question des mineurs disparaît (opinions d'adolescents vues par leurs parents, attention de la CNIL), et ce choix se défait sans peine plus tard. App Store : 18+.
- **15 ans et plus, comme décidé** : les cercles familiaux avec des adolescents restent possibles. Apple oblige alors à afficher 16+ sur l'App Store, puisque sa note ne peut pas descendre sous l'âge minimum du jeu.
- **16 ans partout** : le jeu et l'App Store disent la même chose, mais ce seuil ne correspond à aucune règle française.

**Choix 2. « Jusqu'au second tour (2 mai 2027), comment faire connaître Elenchos ? »** D'où vient la question : la période électorale (partie 6, point 6). Elle remplace, pour le public, la recommandation de discrétion faite pour le test (D-074, point 5).
- **Lancement discret (Recommandé)** : le bouche-à-oreille entre proches, sans publicité payante, sans prise de parole qui relie le jeu à la campagne. Cela réduit le pire scénario : un article sur « l'application qui fiche les opinions politiques des familles ».
- **Communication ouverte, sans lien avec la campagne** : réseaux et presse, pour plus de joueurs, mais plus de regards sur un jeu publié sans avocat. Jamais de ciblage publicitaire sur des centres d'intérêt politiques.

---

## Décisions antérieures touchées

- **D-061, point 1 (texte de la carte)** : remplacé pour le public, comme D-075 le prévoit. Deux ajouts touchent la lettre du texte validé : « Ton portrait se dessine » est reformulé, et une phrase sur les totaux sans nom est ajoutée.
- **D-061, point 2 (tout effacé à la fin du test)** : remplacé par des durées réelles, comme D-075 le prévoit.
- **D-061, point 3 (pas de phrase sur l'absence d'avocat)** : tenu. Je ne le rouvre pas.
- **D-045, point 1** : les 12 mois sont tenus et annoncés. L'e-mail d'avant effacement n'est pas promis, parce qu'il est infaisable (P-30). Comment prévenir reste une question pour vous, pas urgente : aucun compte n'atteint 12 mois avant décembre 2027.
- **D-052, point 2** : la carte et N6 disent maintenant les trois comptes du réglage, dès le premier joueur public, comme D-052 le demande.
- **D-042, point 2** : appliqué, sous la forme d'une liste fermée des usages dans N6.
- **D-006 et D-058, point 4 (15 ans)** : seul le choix 1 les modifierait.
- **D-074, point 5 (les quatre garde-fous, arbitrages de l'équipe à ratifier)** : le garde-fou 4 est remplacé, le garde-fou 2 étendu à la fiche de l'App Store, et trois points sont ajoutés (partie 6).
- **D-043, point 3** : Apple s'ajoute, pour la distribution par l'App Store, comme intermédiaire hors d'Europe inévitable (comme pour TestFlight dans `testflight-juridique.md`).
- **`testflight-juridique.md`, 1.6** : les ajouts sur TestFlight dans N6 deviennent une ligne conditionnelle.

## Limites et doutes

- **Non vérifié à la source** :
  - la numérotation de la LCEN après la loi SREN ;
  - la sanction des mentions légales ;
  - la Licence Ouverte des données de l'Assemblée ;
  - le téléphone de Scalingo ;
  - les mots exacts des réponses du chiffrement et des champs « Sign-in information » ;
  - le partage des chiffres d'analyse avec les développeurs, sur la base d'un accord de la personne ;
  - le seuil « à grande échelle » qui rendrait obligatoire un délégué à la protection des données (art. 37). Petit aujourd'hui, il se rapprochera avec quelques milliers de joueurs.
- **Trois causes de refus par Apple, hors de la règle 5.1.1 (ix)**, à signaler à Front-end et Back-end :
  - **l'iPad** : l'application refuse de s'ouvrir sur un iPad. Les applications iPhone « should run on iPad whenever possible » (règle 2.4.1, de mémoire), et les relecteurs testent souvent sur iPad ;
  - **la règle 1.2** (vérifiée) : pseudos et noms de cercle sont des contenus écrits par les joueurs. Apple demande un filtre, un moyen de signaler, un moyen de bloquer, et un contact publié. Seul le contact existe. Le risque est faible pour des cercles privés sur invitation, mais il est réel ;
  - **le manifeste de confidentialité** (`jeu/ios/App/App/PrivacyInfo.xcprivacy`) existe, en cours de travail par un autre agent. Il déclare les mêmes types que 4.1, sans suivi, à un écart près : « Product Interaction » n'y porte que l'usage Analytics, alors que 4.1 coche aussi App Functionality (le « déjà vu » et le verrou servent au jeu). Les deux doivent dire la même chose : à trancher entre Back-end et Juridique, puis aligner.
- **Une limite de forme** : un inconnu qui télécharge Elenchos sans invitation ne peut pas jouer, puisque les cercles naissent d'un lien du porteur. Les notes le disent. Apple peut le juger trop limité (règle 4.2, de mémoire).
- **Hypothèses sur vous** : vous publiez hors de votre métier, et aucun joueur n'est candidat, élu ou salarié d'une campagne.
- **À tester avec de vraies personnes** :
  - la nouvelle carte : la lisent-ils, comprennent-ils que le cercle voit leur portrait ?
  - « Qui, durée, droits » : est-elle ouverte ? rassure-t-elle ou inquiète-t-elle ?
  - avec 15 ans : les adolescents dans un cercle familial ;
  - les captures de la révélation qui sortent d'un cercle.

## Sources

Consultées le 21 décembre 2026 :
- Apple, [Age ratings values and definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions) (vérifié)
- Apple, [Set an app age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating) (vérifié ; citation sur l'âge forcé)
- Apple, [Manage EU Digital Services Act trader requirements](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements) (vérifié)
- Apple, [App privacy details](https://developer.apple.com/app-store/app-privacy-details/) (vérifié)
- Apple, [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) : règles 1.2, 2.1, 4.8, 5.1.1 (i), (v), (ix), 5.1.2 (i) (vérifié ; la page lue s'arrête à 5.2.5, la règle 2.4.1 est citée de mémoire)
- Scalingo, [Legal notice](https://scalingo.com/legal-notice) et [Data Processing Agreement](https://scalingo.com/data-processing-agreement) (recherche)
- Loi SREN et LCEN : [Doctrine, loi n° 2024-449, article 6](https://www.doctrine.fr/l/texts/lois/JORFTEXT000049563368/articles/LEGIARTI000049565876) (recherche)

Fichiers du projet lus : `.claude/agents/juridique.md`, `.claude/agents/ux.md`, `CLAUDE.md`, `docs/decisions.md` (en entier, jusqu'à D-075), `docs/etape-6/cap-une-semaine.md`, `docs/etape-6/testflight-juridique.md`, `docs/etape-6/donnees.md`, `docs/etape-6/rapports/periode-electorale-juridique.md`, `docs/etape-6/couvrir-les-textes.md` (partie 7), `docs/etape-6/rapports/etape2-2-10-pages-demonstration.md`, `docs/etape-6/mots-etape2.md` (parties 16 à 20), `docs/onboarding.md`, `jeu/src/serveur/accord.ts`, `jeu/public/textes/` (entree, reglages, compte, accueil, pages), `jeu/src/base/menage.ts`, `jeu/CONTRAT.md` (2.15, 2.16, partie 6), `jeu/ios/App/App/Info.plist`, `jeu/ios/App/App/PrivacyInfo.xcprivacy`, `jeu/src/serveur/config.ts`.
