<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Les propositions de candidats et l'argument du joueur : l'avis de Juridique

*Version adaptée à la préférence du porteur : il veut des arguments liés à la présidentielle, et une raison écrite que le cercle voit quand il devine, avec une limite de caractères. Elle remplace mon rapport précédent.*

## En bref

- **La présidentielle : rien de rédhibitoire.** Aucune loi n'interdit à un jeu de présenter des propositions de candidats, et aucune règle d'Apple ne vise les élections. Deux conditions ne se discutent pas : ne jamais publier de chiffre sur ce que pensent les joueurs, et ne rien montrer d'un candidat la veille et le jour de chaque tour.
- **La raison écrite montrée quand on devine : rien de rédhibitoire, à une condition.** Elle doit arriver avec les quatre protections qu'Apple exige pour tout contenu écrit par les joueurs (règle 1.2) : un filtre, un bouton « Signaler », un moyen de bloquer, un contact publié. Sans elles, le refus d'Apple est probable.
- **Ma recommandation sur le moment : aucune des deux dans la version du 30 décembre.** La raison écrite peut arriver par une mise à jour en janvier, la présidentielle à partir de la liste officielle des candidats. Le 30 décembre ne demande que deux décisions, rien à construire.
- Je ne suis pas avocat. Les points marqués « avocat » sont à faire vérifier.

---

## Question 1 — La présidentielle dans une application publique

**Point rédhibitoire ? Non.** Ce n'est ni un sondage, ni de la propagande, ni de la publicité politique, et Apple n'a aucune règle sur les élections (règles lues à la source le 25 décembre 2026, version du 16 octobre 2026). Le risque est la neutralité et la gravité d'une fuite. On le maîtrise par la conception.

### 1.1 Les conditions pour le faire bien

**Les sondages** (loi du 19 juillet 1977, articles 1er et 11, cités de mémoire)
- L'avis du cercle sur une proposition de candidat n'est pas un sondage : 3 à 10 proches nommés, pas d'échantillon d'une population, rien de publié.
- Il y a moins de marge qu'avec un vote de l'Assemblée : la loi vise tout sujet lié « de manière directe ou indirecte » au débat électoral.
- **Condition : aucun chiffre ne sort jamais d'un cercle.**
  - Aucun cercle n'est jamais additionné à un autre (D-025, D-027).
  - Le registre public prévu au §8 ne publie jamais de « taux de choix par option » sur une proposition de candidat. Le §9 l'interdit déjà pour tous les textes ; je le rappelle parce que le §8 cite ce taux parmi ses statistiques.
  - Aucune phrase du type « 62 % des joueurs soutiennent… », même pour rire, même sur un réseau social.
- **La veille et le jour de chaque tour :** on ne montre rien d'un candidat. Le Code électoral interdit la propagande par voie électronique à partir de la veille à zéro heure (L. 49, de mémoire). Une présentation équilibrée n'est probablement pas de la propagande, mais la prudence est la règle de tous les médias ces jours-là.
  - En pratique, un texte s'ouvre le jour J à 18h et se révèle le jour J+2 à 18h (C-006, lecture A). Le dernier texte de candidat s'ouvre donc le mercredi à 18h et se révèle le vendredi à 18h.
  - Pour des tours les 18 avril et 2 mai, ce sont le mercredi 14 avril et le mercredi 28 avril.
  - Le samedi et le dimanche, on sert des textes éloignés de la campagne (garde-fou 3). Les dates restent un réglage.

**L'équité entre candidats**
- La loi n'impose rien de tel à un jeu, à ma connaissance. Les règles de l'Arcom visent la radio, la télévision et certaines vidéos à la demande.
- C'est le premier risque d'image : choisir « quelques candidats », c'est prendre parti.
- **Conditions :**
  - Tous les candidats retenus, **le même nombre de propositions chacun**.
  - Une **règle écrite d'avance et publiée** pour choisir les candidats et les propositions. Exemple : les premières mesures de la déclaration officielle de chaque candidat. L'équipe ne choisit pas au cas par cas.
  - Les quatre raisons : de vrais arguments, sourcés et datés. Les raisons contre ne viennent pas toutes du même camp.
  - Le registre public tient le compte des propositions par candidat, comme D-044 point 3 le fait pour les groupes. On compte les propositions, jamais les avis.
  - Aucun argent ni aucune demande d'un candidat ou de son équipe (règle de l'argent n° 5, D-042).
- **Ce qui reste ouvert : qui compte comme candidat, et à partir de quand.** Avant la liste officielle du Conseil constitutionnel (attendue vers la mi-mars, date de mémoire), aucune définition n'est neutre. Voir le QCM 1.

**L'article 9 du RGPD**
- « Favorable à la proposition de X », lié à un compte, est presque une intention de vote. C'est toujours une opinion politique, déjà couverte par la carte d'accord (« Tes réponses révèlent tes opinions politiques. Elles servent au jeu »). L'usage ne change pas : à ma lecture, il n'y a pas d'accord à redemander (D-079 point 2). Avocat.
- **Conditions :**
  - **L'analyse d'impact est faite avant le premier texte de candidat.** Une fuite en campagne serait le pire scénario : un fichier de préférences électorales de familles. L'outil de la CNIL est gratuit, et l'équipe peut la préparer depuis `donnees.md`.
  - **Informer** : une ligne dans « Qui, durée, droits », et un écran une fois dans le jeu. Exemple : « Pendant la campagne, certains textes sont des propositions de candidats. Comme les autres, ton cercle seul voit tes réponses. »
  - **La ligne rouge du §9** (« jamais de proximité partisane cumulée ») : aucun écran ne regroupe les réponses d'un joueur par candidat. Cela vaut pour Moi, l'écran d'un proche, l'historique et la phrase de la semaine. On révèle l'auteur texte par texte, comme aujourd'hui.
  - La CNIL surveille ce terrain : en janvier 2022, elle a annoncé vérifier l'application Elyze quelques jours après son succès, et Elyze a supprimé ses données (presse, voir Sources).

**Les règles d'Apple**
- Rien n'interdit le contenu politique. « Political » n'apparaît qu'en 1.1.1, pour exempter la satire.
- **Conditions :**
  - **Décrire la fonction dans les notes au relecteur** d'une version envoyée à Apple, avant que le premier texte de candidat ne paraisse (2.3.1 a : « All new features, functionality, and product changes must be described »). Ajouter ces textes depuis le serveur sans l'avoir jamais dit serait une fonction cachée.
  - **La description sur l'App Store** ne doit pas dire « seulement l'Assemblée ». Elle ne change qu'avec une nouvelle version.
  - **Aucun nom, visage ni logo** de candidat ou de parti sur la fiche et les captures (déjà prévu).
  - **Le risque 5.1.1 (ix)** (données sensibles publiées par un particulier), déjà le premier risque de refus, devient plus visible. Si Apple refuse pour ce motif, la question d'une structure revient (D-075).

**Les sources et les erreurs**
- On prend les documents des candidats : déclaration officielle, programme, entretiens. On cite court, avec la source et la date, révélées à 18h. Les idées sont libres ; un programme est une œuvre, et la courte citation est permise (Code de la propriété intellectuelle, L. 122-5, de mémoire).
- La Licence Ouverte des données de l'Assemblée ne couvre pas ces documents.
- Ni image ni vidéo d'un débat télévisé : elles appartiennent au diffuseur.
- Une erreur de l'IA sur un candidat est le pire cas :
  - un juge peut ordonner en 48 heures d'arrêter une information inexacte diffusée en masse. Cela vaut à partir du 1er janvier 2027 pour un vote en avril (Code électoral, L. 163-2, de mémoire). Une erreur honnête n'en remplit probablement pas les conditions ;
  - les parades : la lettre des sources, la vérification de fidélité de Contenu, la mention de l'IA, un erratum daté en visant 24 heures, et le droit de réponse respecté.

### 1.2 Avant le 30 décembre, ou par une mise à jour

- **Avant le 30 décembre : rien à construire.** Il n'y a pas encore de candidat officiel. Deux choses seulement :
  - le porteur tranche le QCM 1 ;
  - les notes au relecteur de la première version ne promettent rien qui contredise la suite. Je recommande de ne pas annoncer les candidats dès maintenant : cela rendrait le premier examen plus risqué sans rien apporter.
- **Avec une mise à jour, avant le premier texte de candidat :**
  - l'analyse d'impact ;
  - la ligne de « Qui, durée, droits » et l'écran d'information ;
  - la règle de choix, publiée ;
  - la fonction décrite à Apple et la description corrigée ;
  - les dates de la veille et du jour du vote en réglage ;
  - la relecture d'avocat, période électorale comprise (D-044 point 4), recommandée et présentée avec son prix (D-063).

---

## Question 2 — La raison écrite, montrée au cercle quand il devine

**Point rédhibitoire ? Non, si les quatre protections d'Apple sont là.** Une phrase lue par d'autres est un contenu écrit par les joueurs (règle 1.2). Apple exige un filtre, un moyen de signaler avec une réponse rapide, un moyen de bloquer et un contact publié. Sans eux, le refus est probable. En droit français, le porteur devient hébergeur : il doit retirer vite un contenu manifestement illicite qu'on lui signale. C'est faisable.

### 2.1 Les conditions pour le faire bien

**Le consentement**
- La raison écrite est facultative. L'accord se donne au moment d'écrire, par une phrase claire sous le champ et le bouton d'envoi. Il n'y a pas de nouvelle carte d'accord à imposer à tous. Avocat.
- La carte d'accord des nouveaux joueurs reçoit une phrase.
- Mots proposés sous le champ (à reprendre par UX) :
  > « Ton cercle la lira demain, sans ton nom, en devinant. À 18h, il saura qu'elle est de toi. N'y mets ni le nom ni l'avis d'un proche. »

**Les mots de « Qui, durée, droits »** (proposés, à reprendre par UX, puis par l'avocat)
> « **Ta raison écrite.** Si tu écris ta propre raison, ton cercle la lit le lendemain, sans ton nom, quand il devine ; à 18h, il sait qu'elle est de toi. Elle est chiffrée. Elle est effacée quand tu effaces tout, quand ton compte est effacé, ou quand tu quittes le cercle. Si quelqu'un la signale, elle est retirée. N'y écris ni le nom ni l'avis d'un proche, ni rien sur ta santé. »
- La phrase publique « Seul ton cercle les voit » reste vraie avec le traitement automatique des signalements (QCM 3, option 1). Avec une lecture par le porteur (QCM 3, option 2), il faudrait ajouter : « sauf une raison écrite signalée, que lit le responsable du jeu pour décider de la retirer ».

**La modération et les quatre protections d'Apple**
- **Le filtre**, sans IA (D-043 point 3), avant l'envoi. Il refuse :
  - une liste de mots injurieux ;
  - les liens, les « @ » et les suites de chiffres (téléphones) ;
  - **le pseudo d'un membre du cercle**. C'est simple et utile : « Papa est… » est refusé si « Papa » est un pseudo du cercle.
- **« Signaler »** sur chaque raison écrite, au Deviner et à la révélation. Le traitement est automatique (QCM 3). Apple attend, d'après le texte habituel de ses refus au titre de 1.2 (de mémoire, non vérifié), un retrait sous 24 heures et l'exclusion de l'auteur fautif.
- **Bloquer** : un réglage « Ne plus voir les raisons écrites de [pseudo] », que l'autre ne voit pas, et un réglage « Ne pas afficher les raisons écrites ». Bloquer retire aussitôt ses phrases de l'écran.
- **Contact publié** : il existe déjà (D-076 point 4).
- **Des règles acceptées avant d'écrire** : pas d'injure, pas de nom ni d'avis d'un proche, pas de santé, pas de lien, et « aucune tolérance ». Apple le demande d'habitude, de mémoire. Le jeu n'a pas encore de conditions d'utilisation : ces règles en sont le premier morceau.
- **L'auteur est prévenu d'un retrait** (« Ta raison a été retirée après un signalement. »). C'est ce qu'exigerait le règlement européen sur les services numériques, s'il s'applique à un particulier qui offre un jeu gratuit, ce qui est incertain (avocat). Le faire ne coûte presque rien.
- **Aucun écran ne regroupe les raisons écrites d'une personne**, en dehors de son propre historique.

**La limite de caractères**
- Plus c'est court, moins on y met le nom d'un proche, une donnée de santé ou une injure, et moins le texte identifie son auteur.
- Je recommande **80 signes au plus**, sur une ligne, sans retour à la ligne. C'est la longueur d'une raison du jeu.
- Le chiffre exact relève aussi d'UX (le clavier et la règle « aucun écran ne défile ») et de Game design : voir le QCM 2.

**La conservation, l'export et l'effacement**
- **Montrée au cercle** : de la manche du Deviner à la fin de « Revoir la révélation » de ce texte.
- **Gardée pour son auteur** : tant que son compte existe, dans son historique.
- **Effacée** :
  - par « Tout effacer » ;
  - à l'effacement du compte, y compris après 12 mois sans ouverture ;
  - après 7 jours pour un invité sans compte ;
  - quand son auteur quitte le cercle (règle 4, comme D-067 : la carte garde son verdict, pas la phrase) ;
  - quand elle est retirée après un signalement : on ne garde qu'une trace sans le texte (date, motif).
- **« Emporter mes données »** donne au joueur ses propres phrases (portabilité, art. 20), jamais celles des autres.
- **À vérifier par l'avocat, avant de construire :** un hébergeur doit peut-être garder un an de quoi identifier l'auteur d'un contenu (loi pour la confiance dans l'économie numérique et décret du 20 octobre 2021, de mémoire). Cela pourrait contredire « Tout effacer » pour cette seule trace.

**Les mineurs de 15 à 17 ans**
- En droit, un adolescent de 15 ans consent seul (loi Informatique et libertés, art. 45, de mémoire).
- Le risque est concret :
  - un adolescent dont la phrase est lue par ses parents, et reconnue à sa façon d'écrire, même sans nom ;
  - une phrase blessante d'un parent, lue par son enfant.
- **Conditions :**
  - le réglage « Ne pas afficher les raisons écrites », offert à tous, puisqu'on ne sait pas qui est mineur ;
  - la consigne sous le champ ;
  - le filtre du pseudo ;
  - l'analyse d'impact qui traite enfin le point « adolescent dans un cercle familial » (`sortie/juridique.md`, 4.2). La raison écrite l'aggrave.

### 2.2 Avant le 30 décembre, ou par une mise à jour

- **Si on la met dans la version du 30 décembre, tout ceci doit être prêt avant l'envoi à Apple :**
  - le champ et sa limite ;
  - le filtre, « Signaler », le blocage et le réglage de lecture ;
  - les règles acceptées avant d'écrire ;
  - le traitement automatique des signalements ;
  - les mots de « Qui, durée, droits », de la carte et du champ ;
  - l'export et l'effacement ;
  - les notes au relecteur réécrites : la phrase « The only text players write is a nickname […] and a circle name » devient fausse ;
  - l'étiquette de confidentialité (« User Content ») ;
  - la question de l'avocat sur la conservation des données d'identification.
  
  C'est beaucoup pour cinq jours, et c'est au premier examen qu'Apple vérifie le plus la règle 1.2.
- **Ma recommandation : une mise à jour en janvier**, envoyée à Apple avec tout cela et décrite dans les notes (2.3.1 a). Le 30 décembre ne demande alors rien.

---

## Ce qui reste ouvert : les questions au porteur

**QCM 1 — « À partir de quand des propositions de candidats, et lesquels ? »**
1. **Dès la liste officielle, vers la mi-mars, tous les candidats à parts égales (Recommandé).** C'est la seule liste que personne ne peut contester. Cela donne environ quatre semaines avant le premier tour, puis deux candidats jusqu'au second.
2. **Dès janvier, les candidats déclarés des partis qui ont un groupe à l'Assemblée, à parts égales.** Le jeu commence plus tôt, sur une règle qui prolonge l'égalité entre groupes déjà en place. Mais les petits candidats en sont exclus, et la frontière sera contestée.
3. **Dès janvier, quelques candidats d'un débat récent.** C'est votre idée telle quelle. Mais la liste serait celle choisie par la chaîne qui a organisé le débat, et le jeu paraîtrait prendre parti.

**QCM 2 — « Combien de signes pour une raison écrite ? »**
1. **80 signes (Recommandé).** C'est la longueur d'une raison du jeu : assez pour une idée, trop peu pour un nom et une histoire.
2. **120 signes.** On y nuance davantage, mais on reconnaît mieux l'auteur, et une phrase blessante y tient plus facilement.
3. **50 signes.** C'est le plus sûr, mais beaucoup de raisons n'y tiendront pas.

**QCM 3 — « Quand une raison écrite est signalée, que se passe-t-il ? »**
1. **Elle est retirée aussitôt, sans que personne la lise ; après trois retraits, son auteur ne peut plus écrire pendant 30 jours (Recommandé).** C'est automatique, vous n'avez rien à lire chaque jour, et personne ne lit d'opinion.
2. **Elle est masquée, puis vous la lisez et décidez sous 24 heures.** C'est plus juste pour son auteur, mais c'est une tâche quotidienne, vacances comprises, et vous lisez des opinions de joueurs.

**QCM 4 — « La raison écrite, dans la version du 30 décembre ou par une mise à jour ? »**
1. **Par une mise à jour en janvier (Recommandé).** La sortie ne prend pas de retard, et Apple examine la raison écrite avec toutes ses protections prêtes.
2. **Dans la version du 30 décembre.** Elle est là dès le premier jour. Mais tout le 2.2 doit être prêt en cinq jours, et le risque d'un refus d'Apple monte.

Le porteur ayant donné sa préférence, je n'ai pas posé de question sur le principe. Les autres choix (mots exacts, filtre, réglages) peuvent être tranchés par l'équipe, par délégation (D-102 point 1).

---

## Décisions antérieures touchées

**Par la présidentielle :**
- **Renversés :**
  - le garde-fou 1 : pas de surcouche présidentielle (D-074 point 5, lu comme décidé par D-102 point 1 ; étendu jusqu'au second tour dans `sortie/juridique.md`, partie 6) ;
  - le garde-fou 2 : aucun candidat officiel cité, de la liste au second tour, y compris sur la fiche de l'App Store.
- **Tenus :**
  - le garde-fou 3 (textes éloignés de la campagne les deux week-ends de vote) ;
  - les lignes rouges du §9 ;
  - D-025 et D-027 (aucun total publié) ;
  - D-042 point 3, règle de l'argent n° 5 (aucun argent d'un candidat) ;
  - D-044 point 1 (la mention de l'IA, l'erratum).
- **Touchés :**
  - le §10 : le comparateur de candidats était écarté ;
  - le §11.7 et `produit.md` §7 : le point reste ouvert jusqu'à cette décision ;
  - la promesse et la vision (D-002, D-004 : « un vrai texte examiné à l'Assemblée »). Cela revient au porteur (D-102 point 3) : sa préférence le couvre, si l'orchestrateur l'inscrit ;
  - D-076 point 2, le lancement discret, et le point 6 de `sortie/juridique.md`, partie 6 (jamais « présidentielle » sur la page du jeu ni dans les messages). Le message de 18h et la fiche restent sans ce mot ;
  - D-044 point 4 : la relecture d'avocat, période électorale comprise, reportée par D-075.

**Par la raison écrite :**
- D-002 et le §10 (C-001 : un « pourquoi » libre) ;
- D-024 (le jumeau), les règles 8, 9, 10 et 17 (à voir par Game design) ;
- la carte d'accord (D-006, D-061, par l'ajout d'une phrase) ;
- « Qui, durée, droits » ;
- les notes à Apple ;
- l'étiquette de confidentialité ;
- D-079 point 2 (« base ouverte seulement pour une panne ou une demande du joueur »), seulement si l'option 2 du QCM 3 est retenue ;
- D-110 point 3 : la question de la raison écrite reçoit sa réponse.

---

## Limites

- **Je ne suis pas avocat.** Rien ici n'est un conseil définitif. Trois points demandent un avocat avant de construire :
  - la conservation des données d'identification d'un hébergeur ;
  - l'application du règlement européen sur les services numériques à un particulier qui offre un jeu gratuit ;
  - la suffisance de l'accord donné au moment d'écrire.
- **Sources officielles françaises inaccessibles** : www.legifrance.gouv.fr et www.commission-des-sondages.fr doivent être autorisés dans les réglages réseau de la session.
  - Sont cités de mémoire : la loi de 1977 ; le Code électoral (L. 49, L. 52-8, L. 163-2) ; le Code de la propriété intellectuelle (L. 122-5) ; la loi Informatique et libertés (art. 45) ; la loi pour la confiance dans l'économie numérique et le décret de 2021 ; le règlement sur les services numériques ; le texte habituel des refus d'Apple au titre de 1.2 (24 heures, conditions acceptées, exclusion de l'auteur).
  - Un résumé de recherche dit la loi de 1977 « abrogée par la loi du 20 janvier 2017 ». Je pense que cela ne vise que des articles sur la Commission des sondages, puisque la loi s'appliquait en 2022. À vérifier.
- **Apple** : les règles 1.1.1, 1.2, 1.2.1, 2.3.1 et 5.1.1 (ix) ont été lues mot pour mot le 25 décembre 2026, et le reste de la page parcouru pour les mots « political », « election », « candidate » et « public figure ».
- **Faits non vérifiés** :
  - la liste officielle vers la mi-mars et les tours les 18 avril et 2 mai (annoncés, modifiables) ;
  - la sortie vers le 30 décembre (donnée par le brief) ;
  - l'affaire Elyze (presse de 2022, l'issue formelle du contrôle de la CNIL est inconnue).
- **Lecture du journal** : `docs/decisions.md` (752 Ko) n'a pas pu être lu en entier. J'ai lu D-001 à D-113 et D-141, et fait des recherches ciblées (« présidentielle », « candidat », « Autre », « raison écrite »). Cohérence doit vérifier les entrées D-114 à D-140.
- **Circuit** : ce rapport doit passer par Cohérence puis par le Vérificateur, sur le modèle de relecture (D-071).
- **À vérifier avec de vraies personnes** :
  - Les familles trouvent-elles les propositions de candidats amusantes, ou est-ce là que le dîner tourne mal ?
  - Reconnaît-on l'auteur d'une raison écrite à sa façon d'écrire, en 80 signes ?
  - Les adolescents utilisent-ils le réglage « Ne pas afficher les raisons écrites » ?
- **Respect des consignes** : je n'ai rien ouvert sous `a-ne-pas-ouvrir` ni sous `docs/essai/`, ni cherché sous `jeu/textes/`. Je n'ai rien modifié.

## Sources

- Apple, App Review Guidelines (lu le 25 décembre 2026, version du 16 octobre 2026) : https://developer.apple.com/app-store/review/guidelines/
- Vie publique, règles des sondages (résumé de recherche) : https://www.vie-publique.fr/eclairage/23927-presidentielle-quelles-regles-pour-les-sondages-dopinion
- Next INpact, la CNIL et Elyze (janvier 2022) : https://next.ink/brief-article/la-cnil-va-verifier-la-conformite-delyze-le-tinder-de-la-presidentielle/
- Next INpact, Elyze supprime ses données : https://next.ink/brief-article/sous-pression-elyze-annonce-la-suppression-de-toutes-les-donnees-et-le-passage-en-open-source/
- Euronews, Elyze et la protection des données (18 janvier 2022) : https://www.euronews.com/2022/01/18/french-voting-app-sparks-concerns-over-data-protection-ahead-of-election
- Journal du Geek, critiques sur la neutralité d'Elyze (juin 2022) : https://www.journaldugeek.com/2022/06/15/elyze-pourquoi-lapp-est-accusee-davoir-manipule-les-elections-presidentielles/

Fichiers du projet lus :
- .claude/agents/juridique.md
- CLAUDE.md
- docs/projet.md
- docs/vision.md
- docs/decisions.md (en partie, voir Limites)
- docs/produit.md (sections 6 et 7)
- docs/etape-6/rapports/periode-electorale-juridique.md
- docs/etape-6/couvrir-les-textes.md (parties 4 à 7)
- docs/etape-6/sortie/juridique.md (parties 6, 7, décisions touchées, limites)
- docs/etape-6/rapports/raison-ecrite-badges.md
