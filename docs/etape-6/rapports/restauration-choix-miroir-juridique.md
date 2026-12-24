<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Juridique : ce que la restauration perd, et le miroir

Date : 24 décembre 2026. Je ne suis pas avocat. Je cite de mémoire le RGPD et trois textes du comité européen : les lignes directrices 9/2022 (violations, v2.0, 2023), 01/2021 (exemples de violations) et 03/2022 (interfaces trompeuses). Le site du comité ne répond pas depuis cette session : pour vérifier, il faut autoriser `www.edpb.europa.eu` dans les réglages réseau.

**Une règle pour tout ce qui suit.** Une restauration remet la base dans l'état de la copie. Le retour en arrière n'a pas le même poids dans les deux sens :
- revenir à plus de traitement (compter, prévenir, connecter) contre la volonté du joueur est un problème de droit ;
- revenir à moins ne l'est pas.

D'où ma règle pour tout rejeu : on ne rétablit que des refus et des coupures. On ne recrée jamais un accord, une session ni un abonnement.

---

## 1. Les cinq choix perdus

**Ma recommandation : rejouer les cinq, en un seul pas, avant la sortie publique.** Les sessions passent en premier : c'est le seul cas bloquant. Pour la base d'aujourd'hui (le porteur, son père, le compte de test), rien ne bloque.

| Choix perdu | Droit touché | Gravité | Niveau |
|---|---|---|---|
| Appareil déconnecté (`session`) | Sécurité et confidentialité (art. 5.1.f, 32), sur des données de l'art. 9 | Élevée quand le cas se produit ; rare | **Bloquant avant la sortie** (parade d'attente peu coûteuse, voir 2) |
| Refus d'être compté (`mesures_refusees`) | Opposition (art. 21.1), promise dans « Qui, durée, droits » (D-066 point 3) | Faible pour la personne, mais un manquement net | À traiter avant la sortie |
| Message de 18h coupé (`message_coupe`) | Retrait de l'accord au message (art. 7.3) ; D-029 promet la coupure | Faible | À traiter avant la sortie |
| Appareil retiré (`abonnement`, `abonnement_web`) | Retrait de l'accord pour cet appareil (art. 7.3) ; confidentialité si l'appareil a changé de main | Faible à modérée | À traiter avant la sortie |
| Carte refusée (`vu`, objet `carte`) | Ce n'est pas un droit. C'est une protection de la liberté de l'accord (art. 4.11, 7.4, considérant 42), contre la demande répétée (« continuous prompting », 03/2022) | Modérée ; nulle aujourd'hui | Bloquant avant la première nouvelle carte servie à des comptes existants. À construire dans le même pas, sans attendre |

**L'appareil déconnecté.**
- Exemple : Marie perd son téléphone et le déconnecte à 20h. La base tombe dans la nuit, et on restaure la copie de la nuit d'avant.
- Qui trouve le téléphone rouvre le jeu. Il lit ses réponses (des opinions politiques), son portrait et les révélations de son cercle. Il peut emporter son fichier, quitter un cercle, ou tout effacer.
- Le risque réel suppose que l'appareil garde son jeton. « Me déconnecter » touché sur l'appareil lui-même efface ce jeton (D-109, pour Chrome) : la ligne qui revient en base n'ouvre alors rien.
- Restent deux cas :
  - une déconnexion faite depuis un autre appareil, si le jeu le permet (le rapport le laisse entendre ; à confirmer par Back-end) ;
  - des sessions coupées par le serveur, par exemple après une fuite. Une copie plus ancienne les rouvrirait, sauf si leur validité dépend d'un secret changé hors de la base. À vérifier par Back-end.
- Si le cas se produit, c'est en soi une violation de confidentialité. Elle serait probablement à notifier (art. 33), et peut-être à dire aux joueurs (art. 34), puisque ce sont des données de l'art. 9.

**Le refus d'être compté.**
- Hugo refuse à 21h. Après la restauration, ses gestes sont de nouveau comptés, et ses Réglages montrent l'interrupteur rallumé.
- Le dommage est faible : ce sont des totaux au-dessus d'un seuil, sur des gestes et non sur des opinions.
- Le manquement est net : après une opposition, le responsable « ne traite plus » (art. 21.1).
- Si l'analyse d'impact retient l'accord comme base légale, c'est un retrait (art. 7.3). La conséquence est la même.
- Hypothèse : les totaux de gestes sont calculés aujourd'hui, puisque le fichier emporté montre des « verrous des totaux ».

**Le message coupé.**
- Le message revient chaque soir. Son texte est fixe.
- Le message d'arrivée porte pourtant le pseudo d'un nouvel entrant (`CONTRAT.md` 2.7).
- La perte ne joue que pour une coupure faite dans le jeu. Coupé dans les réglages du téléphone, le message n'arrive de toute façon pas.

**L'appareil retiré.**
- Le message repart vers un appareil retiré. Souvent rien n'arrive, quand l'application a été supprimée (hypothèse sur le comportement d'Apple).
- Le pire cas : une tablette partagée, ou un téléphone donné avec l'application encore installée. Un tiers lit alors sur l'écran verrouillé que la personne joue, et le pseudo d'un nouvel entrant.

**La carte refusée.**
- La marque se pose de nouveau chaque fois que la carte s'affiche (D-118 point 4).
- Elle ne revient donc pas pour le joueur qui a refusé et ne rouvre plus le jeu. Lui reçoit le message chaque soir, et chaque message le ramène devant la carte : c'est exactement ce que la marque empêche (D-117 point 7 a).
- Aujourd'hui, aucune nouvelle carte n'est servie à des comptes existants : le risque est nul.

**Les deux autres pertes du rapport.**
- Le pseudo changé : à surveiller. Pour le rejouer, il faudrait mettre des pseudos dans le fichier de l'opération, soit plus de données pour peu d'enjeu. On le note au registre.
- L'accord donné depuis la copie : rien à faire. Le redemander une fois après une panne va du côté prudent, et ce n'est pas une demande répétée.

**Options écartées.**
- Rejouer aussi le pseudo et l'accord.
- Rejouer seulement les sessions : les art. 21 et 7.3 resteraient ouverts, alors que le même pas les couvre pour presque rien.

**Pour l'avocat.**
- La base légale des mesures de gestes : l'intérêt légitime, qui ouvre l'opposition, ou l'accord.
- Une session revenue, si elle sert : faut-il notifier ?

---

## 2. La correction du constructeur

**Ma recommandation : elle est acceptable, et c'est la bonne voie.**
- Elle ne crée aucune donnée gardée dans la durée : la liste vit quelques heures, sur la machine de l'opération.
- Elle ne va que vers le moins :
  - un refus levé depuis la copie revient ;
  - une session ouverte depuis la copie est perdue.
- Elle sert l'exactitude (art. 5.1.d), l'opposition (art. 21), le retrait (art. 7.3), la sécurité (art. 32) et la protection dès la conception (art. 25).
- Sa base est le respect de ces droits (art. 6.1.c). Cette finalité est compatible avec celle d'origine (art. 6.4).

**Les conditions de la liste « choix », à poser avant de construire :**
1. **Seulement des numéros de lignes.**
   - Pour les trois refus : les numéros des joueurs.
   - Pour les sessions et les abonnements : leurs numéros.
   - Jamais un jeton, une empreinte de jeton, une adresse d'envoi d'Apple ou du navigateur, leurs clés, ni un pseudo.
   - Back-end écrit et teste deux choses : un numéro de session ne permet pas de se connecter, et un numéro d'abonnement ne permet pas d'envoyer un message.
2. **Le régime des journaux.**
   - La liste est étiquetée « choix », datée, comptée et porte son empreinte. Elle est refusée si elle est coupée, échangée ou retouchée.
   - Elle va dans le même fichier, sur la même machine, et elle est effacée au pas 5.
   - Elle ne va ni dans un ticket, ni dans une messagerie, ni dans un journal, ni à un assistant d'IA (D-043 point 3, D-048).
3. **Lue au pas 1, serveurs arrêtés,** à la même date que les deux journaux et la liste « en service » (la garde commune des dates). Sinon, un choix fait entre deux lectures se perd.
4. **Un seul sens, inscrit dans le code.**
   - Pour les refus : ajouter, jamais retirer.
   - Pour les sessions et les abonnements : supprimer, jamais créer. Une fonction qui ne sait pas créer ne peut pas se tromper dans le mauvais sens.
   - Ajouter une marque de carte ne coupe jamais quelqu'un qui a accepté : le filtre lit « marque et accord pas à jour ».
5. **Seulement pour les joueurs encore là après les deux rejeux.** Aucune ligne pour quelqu'un qui a tout effacé depuis la copie.
6. **Avant la réouverture, et vérifié.**
   - Le pas se fait après les rejeux et l'effacement des cercles disparus, avant le pas 4.
   - La vérification ajoute deux contrôles : chaque refus de la liste est en base ; aucune session et aucun abonnement hors de la liste. Si `ok` est faux, on s'arrête.
   - Un refus rétabli après la réouverture arriverait après les premiers gestes comptés.
7. **Aucune marque « restaurée » sur les lignes,** comme pour le verrou du soir.
8. **Un repli quand la liste manque** (base perdue illisible, ou branche « sans la liste ») : déconnecter tout le monde avant de rouvrir. Les refus perdus ne se rattrapent pas : on le note au registre. C'est la décision du porteur, qui mène l'opération.

Il n'est pas nécessaire de limiter la liste des sessions par date de création. Le gain serait faible.

**Une voie plus simple et aussi sûre ?**
- **Pour les sessions seules, oui : tout déconnecter à la réouverture.**
  - C'est plus simple et même plus sûr : rien à lire sur la base perdue.
  - Le coût : chaque joueur se reconnecte une fois. Si les abonnements partent avec les sessions (à vérifier par Back-end), plus personne ne reçoit le message de 18h avant de s'être reconnecté.
  - Je le recommande comme parade d'attente, tant que le pas des choix n'est pas construit, puis comme repli. Pas par défaut : il pénalise tout le monde pour un cas rare.
- **Pour les quatre autres choix, non.** Chaque autre voie garde plus de données, ou laisse le droit tomber.

**Options écartées.**
- Un journal des choix, comme celui des départs : une donnée de plus, gardée en continu, à décrire dans « Qui, durée, droits » et dans le fichier. Plus lourd, pour le même résultat.
- Un rejeu « au plus juste », qui retirerait aussi un refus levé depuis la copie : il faudrait l'état complet, et une erreur ferait compter ou prévenir plus.
- Ne rien rejouer : le cas des sessions reste ouvert.

**Phrase.** Aucune n'est obligatoire. Si l'équipe veut rendre la promesse visible, une fois le pas construit et essayé (hauteur à mesurer, D-112), voici la fin de la ligne des copies de secours :
> Si l'une d'elles sert après une panne, ton effacement ou ton départ est refait, et ce que tu avais refusé ou coupé le reste.

**Pour l'avocat :** faut-il le dire au public ? Ma lecture : non, la finalité est la même.

---

## 3. Le miroir dans l'en-tête du fichier

**Ma recommandation : ajouter cette phrase dans `lire_ce_fichier`, juste après celle du score.**

> « miroir » : dans un cercle que tu as créé, quand tu devines à ton tour les trois premières réponses de la personne que tu as invitée, combien tu en as devinées (« textes_devines ») et combien tu en as trouvées (« trouvees »). Il ne sert qu’à reprendre où tu en étais, puis à te montrer ton résultat. Il est effacé quand tu reviens au cercle, après ton résultat. Sinon, 7 jours après sa première réponse à ton défi, tu ne peux plus la deviner, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris. Il est aussi effacé si l’un de vous deux quitte le cercle.

**Pourquoi.**
- Le droit d'accès comprend la durée (art. 15.1.d).
- L'en-tête promet « ce qu'Elenchos garde de toi ». Sans la phrase, le créateur voit deux nombres sans savoir ce qu'ils sont, ni quand ils partent.

**Ce que j'ai vérifié.**
- La phrase suit le code de la copie du lot 7 (`emporter.ts`, l. 342) : la clé `miroir`, les champs `cercle`, `textes_devines` (tiré de `faits`) et `trouvees`.
- L'en-tête est le même pour tous. « Dans un cercle que tu as créé » rend la phrase vraie pour qui n'a rien créé.
- J'écarte « dès que tu as fini ». La lecture ne part que du « Retour au cercle » du bilan, d'après le constructeur. Un créateur qui ferme le jeu sur son résultat garde donc la ligne : la phrase promettrait moins de conservation qu'il n'y en a.

**Deux réserves.**
- La phrase vaut tant que D-118 point 3 reste tel quel. Si le porteur choisit l'option de Game design, la phrase des 7 jours devient fausse : il faut alors me reconsulter.
- Dans le cas des deux miroirs, le second part plus tôt que ce qu'elle dit. C'est inexact, mais dans le sens du moins, et la correction de la question 5 le règle.

**À ajouter au test des 7 jours :** l'en-tête porte cette phrase, avec sa contre-épreuve.

**Options écartées.**
- Pas de phrase (art. 15.1.d).
- Reprendre les mots internes de `carte.ts`, « liaison » et « ménage » : c'est du jargon.

**Pour l'avocat :** rien de neuf. L'asymétrie déjà notée tient : le fichier de l'invitée n'a pas la ligne du miroir (art. 15.4).

---

## 4. Les trois points à confirmer

Le constructeur a établi qu'aucun joueur ne voit les phrases de `carte.ts`. Leurs retouches ne bloquent donc rien.

**a. `carte.ts`, l. 125, « premier passage du ménage » : confirmé.**
- La raison est celle de ma partie 1 a : un ménage qui échoue n'est pas un passage. La ligne s'accorde avec la l. 119 et avec `CONTRAT.md` l. 210.
- L'ajout est dans la parenthèse, pas au début de la ligne. Cela ne change rien.
- Deux retouches facultatives :
  - « jusqu'au ménage » a le même défaut que « D'ici là » ;
  - « sinon …, départ ou effacement » se lit comme si le départ était un « sinon ».
- Chaîne proposée :
> Aussi longtemps que le score du défi du lien qu’il suit, et effacé avec lui : à la lecture de l’annonce par le créateur, sinon au premier passage du ménage qui suit les 7 jours après la liaison ; aussi au départ ou à l’effacement de l’invité (migration 0006) ; ou au départ du créateur. Passé ces 7 jours, il ne se montre plus au créateur ; entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » du créateur le donne encore

**b. L. 132, le défi d'un compte : confirmé sur le fond.**
- C'est une donnée du joueur lui-même. Son fichier la donne sans limite de durée, et c'est dû (art. 15).
- Deux retouches facultatives :
  - « jusque-là » peut se lire « pendant les 7 jours », alors que le jeu la lit aussi pendant ce temps ;
  - « 7 jours au plus avec lui » est une borne que le ménage ne tient pas à l'heure près (même défaut que la ligne 412 de `donnees.md`).
- Chaîne proposée :
> Joueur provisoire : jusqu’à sa première réponse (le lien est alors lié à lui), sinon effacé avec lui, à l’échéance de ses 7 jours. Compte : jusqu’à Rejoindre ; 7 jours après la liaison du lien, il ne se lit plus, et part au premier passage du ménage qui suit ; entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » du joueur le donne encore ; effacé aussi avec le joueur, ou avec le lien

**c. `LISEZMOI.md`, l. 182, le registre : confirmé dans son principe, à compléter.** Quatre corrections :
1. Le registre existe déjà : c'est la note datée du porteur, tenue chez lui (page « si les données fuient », parties 1 et 3).
2. La violation, c'est la panne. La restauration est la mesure prise.
3. La ligne ne doit pas présumer « sans déclaration ». On décide dans les 72 heures qui suivent la découverte de la panne, et on note pourquoi.
4. Pas de nom, de pseudo ni d'identifiant dans le registre : des nombres suffisent.

Remplacement exact :
> **Puis noter l'opération au registre des violations.** C'est la note datée que le porteur tient chez lui, ni dans le dépôt ni chez l'équipe (`docs/etape-6/sortie/si-les-donnees-fuient.md`, parties 1 et 3). Une panne qui fait perdre des données est une violation, même réparée par une copie (RGPD, art. 4.12 et 33.5). On y note : l'heure où la panne a été vue, sa cause si on la connaît, l'heure de la copie, ce qui est perdu (ce qui s'est fait depuis la copie et n'a pas été rejoué), à peu près combien de joueurs sont touchés, sans nom, pseudo ni identifiant, puis chaque geste de l'opération avec son heure. Dans les 72 heures qui suivent la découverte de la panne, on décide s'il faut notifier la CNIL, et on note pourquoi. La note seule suffit si la panne n'a rien laissé voir ni copier, si chaque vérification a rendu `ok`, et si aucune session supprimée depuis la copie n'a pu revenir. Sinon, ou dans le doute, suivre la page « si les données fuient ».

La dernière condition reste vraie avant et après la construction du rejeu. Elle pousse à faire « tout déconnecter » tant que ce rejeu n'existe pas.

Niveau : à traiter avant la sortie, non bloquant pour l'envoi à Apple.

**Pour l'avocat :** combien de temps garder le registre. Aucun texte ne fixe cette durée, à ma connaissance. Je recommande de le garder tant que le service existe ; après son arrêt, l'avocat fixera la durée.

---

## 5. Le cas des deux miroirs

**Ma recommandation : c'est un enjeu de jeu, pas de droit.** Ce qui part trop tôt part dans le bon sens.
- **Pour l'invitée du second cercle :** son score et le miroir partent plus tôt. Ses réponses sont moins exposées, pas plus. « Qui voit quoi » dit « peut » : la phrase reste vraie.
- **Pour le créateur :** il perd un jeu et une annonce, mais aucun droit.
- **Ce n'est pas une violation au sens de l'art. 4.12.** Aucune faille de sécurité : le traitement efface plus que prévu, sans nuire à personne. Je ne le noterais pas au registre.
- **Ce que cela touche vraiment :** deux choix du porteur, être prévenu à chaque arrivée (D-006 point 4) et le miroir (D-006, D-011). C'est à Game design, Back-end et Front-end d'en juger, puis au porteur si la correction change une règle.

**Deux conditions de droit sur la correction.**
- La lecture porte le cercle de ce qui a été montré, et n'efface que cela.
- La borne des 7 jours reste, cercle par cercle. Rien n'est gardé plus longtemps pour attendre le second miroir.

Les textes (`carte.ts`, `CONTRAT.md` 2.7, ma phrase de la question 3) redeviennent alors exacts. Niveau, côté droit : à surveiller.

**Options écartées.**
- En faire une correction de droit.
- Garder le score du second cercle au-delà de 7 jours pour qu'il se joue (art. 5.1.e ; c'est ma position sur D-118 point 3).

---

## 6. Qui peut restaurer la vraie base (D-048)

**Ma recommandation : le porteur, seul, avec un outil.** Un humain qu'il désigne par écrit peut l'aider. Un agent, jamais.

**Qui.**
- **Le porteur.** Il est responsable de traitement en nom propre (D-042) et seul à tenir les accès (D-048, D-102 point 3). Il lance chaque pas. Il prend seul les décisions que la procédure réserve : restaurer quand même, une demande expresse, la branche sans journaux, tout déconnecter.
- **Un développeur humain, si le porteur en appelle un.** Le LISEZMOI dit « on appelle un développeur » à chaque arrêt. Ce développeur agit sous l'autorité du porteur (art. 29, 32.4) ou comme sous-traitant (art. 28). Il faut :
  - avant tout accès, un engagement écrit : les instructions, la confidentialité, rien de gardé, le fichier effacé ;
  - un accès à son nom, retiré à la fin ;
  - un développeur établi en Europe (D-043 point 3).
  
  C'est une dépense : accord du porteur d'abord (D-063).
- **L'hébergeur, s'il restaure lui-même.** Il est déjà sous-traitant. À vérifier : que son contrat couvre une restauration faite par son support (hypothèse).
- **Jamais un agent,** ni directement, ni par l'intermédiaire du porteur (D-048, D-043 point 3). Cela exclut la liste, le fichier, une capture d'écran, et un refus qui donne des numéros de cercles.
  - Le porteur peut transmettre à l'équipe : `ok` vrai ou faux, un code d'erreur (`42883`, `42P01`), le nom d'une garde qui refuse, le nombre de migrations jouées.
  - Les nombres de cercles du passage à blanc, seulement si nécessaire : dans une petite base, « 1 cercle effacé » désigne quelqu'un.

**Précautions.**
1. **La machine.** L'ordinateur du porteur, à lui seul, disque chiffré, verrouillé dès qu'il s'éloigne.
   - Le fichier des listes va dans un dossier local, hors du dépôt, hors de tout dossier synchronisé et hors des sauvegardes automatiques. iCloud Drive, par exemple, enverrait des identifiants hors d'Europe et les garderait après le pas 5.
   - Le fichier est effacé au pas 5, corbeille vidée.
2. **Les secrets.** L'adresse de la base et l'accès à l'hébergeur ne vont ni dans le dépôt, ni dans un message, ni dans une commande que l'historique du terminal garde. Double authentification chez l'hébergeur (D-055). Si l'un d'eux a été écrit où il ne fallait pas : le changer, comme le dit la page « si les données fuient ».
3. **Le délai.** Les 72 heures partent de la découverte de la panne, quelle que soit la durée de la restauration. On tient le registre au fil de l'opération (point 4 c).
4. **Les décisions qui effacent pour de bon, ou qui font revenir des personnes effacées.** Le porteur les prend par écrit, après un avis de Juridique donné sans aucune donnée. Pas de branche « sans les journaux » sans cet avis (art. 17), et si possible celui de l'avocat.
5. **Une répétition avant d'en avoir besoin** (art. 32.1.d). Une restauration complète, sur une base d'essai chez l'hébergeur, avec des données inventées, et chronométrée. Jamais sur une copie de la vraie base : une copie de vraies données reste de vraies données. C'est une dépense (D-063).

**Dit franchement : aujourd'hui, personne ne peut mener l'opération sans risque.**
- Aucune commande n'existe. Le LISEZMOI le dit : chaque geste est une fonction « appelée par un développeur ».
- Le projet n'a pas de développeur (D-043 point 2).
- Tant que l'outil et le pas-à-pas du porteur n'existent pas et n'ont pas été répétés, la conduite sûre après une panne est : jeu coupé, serveurs arrêtés, pas de restauration, et un humain sous contrat ou le support de l'hébergeur.

Niveau : à traiter avant la sortie publique (art. 32.1.c).

**QCM prêt pour le porteur, à poser quand l'outil sera là (prix d'abord) : « Si une restauration bloque un soir, qui appelle-t-on ? »**
- **Un développeur en Europe, choisi d'avance, sous engagement écrit, appelé seulement si l'outil s'arrête (Recommandé).** L'outil couvre le cas courant ; l'humain couvre le reste, sans accès permanent.
- **Le support de l'hébergeur.** Il est déjà sous contrat ; ce qu'il fait et son prix sont à vérifier.
- **Personne.** Le jeu reste coupé jusqu'à ce qu'on trouve quelqu'un : c'est gratuit, mais une panne peut durer des jours.

---

## Décisions antérieures touchées

Aucune décision du porteur n'est modifiée.
- **D-048 et D-043 point 3 :** précisés pour la restauration (qui agit, ce qu'on peut transmettre à l'équipe). C'est la relecture que D-048 demandait.
- **D-102 point 3 :**
  - la restauration reste au porteur ;
  - rejouer les gestes des joueurs n'est pas « effacer pour de bon », même lecture que pour les rejeux ;
  - « tout déconnecter » en relève s'il supprime les abonnements (lecture de D-117 point 7 a) : c'est la décision du porteur au moment de l'opération.
- **D-029, D-066 point 3, D-117 point 7 a, D-118 point 4 :** appliqués. Leur promesse tient après une panne.
- **D-118 point 3 :** non tranché. La phrase du miroir en dépend.
- **D-006 point 4, et le miroir (D-006, D-011) :** touchés côté jeu par le cas des deux miroirs. Rien n'est modifié ici.
- **D-063 :** la base d'essai chez l'hébergeur et un développeur sont des dépenses.
- **D-112 :** la phrase facultative de « Qui, durée, droits » est à mesurer.

## Limites et doutes

- **Ce que j'ai lu.**
  - `docs/projet.md` et `docs/vision.md` en entier.
  - `docs/decisions.md`, lignes 1 à 1060 en entier, puis D-115 à D-118 par mots-clés (restauration, miroir, copies de secours, journal, Emporter, carte refusée). Je n'ai pas lu les 494 Ko en entier.
  - Copie du lot 7 : `carte.ts`, l. 110 à 140 ; `LISEZMOI.md`, l. 95 à 184 ; l'en-tête et le fichier de `emporter.ts` ; `CONTRAT.md` 2.7.
  - Ailleurs : `onboarding.md`, l. 30 à 36 ; `produit.md`, l. 34 et 90 ; la partie 3 de `si-les-donnees-fuient.md`.
- **Non vérifié, pour Back-end :**
  - un geste qui déconnecte un autre appareil existe-t-il ?
  - la validité d'une session dépend-elle d'un secret gardé hors de la base ?
  - les abonnements partent-ils avec les sessions ?
  - les totaux de gestes sont-ils calculés aujourd'hui ?
  - « Me déconnecter » sur iPhone efface-t-il le jeton, comme dans Chrome ?
  - que fait Apple d'une adresse d'envoi morte ?
  - que fait la restauration de l'hébergeur ?
- **Toujours non traité, et grave :** la branche « sans les journaux », où des personnes effacées reviennent (art. 17).
- **À tester avec de vraies personnes (UX) :** un créateur comprend-il « textes_devines », « trouvees » et « quand tu reviens au cercle » ?

Sources (recherche faite ; le contenu n'a pas pu être relu, le site étant bloqué ici) :
- [Guidelines 01/2021 on Examples regarding Personal Data Breach Notification (EDPB)](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012021-examples-regarding-personal-data-breach_en)
- [EDPB, guidelines 01/2021, version adoptée (PDF)](https://www.edpb.europa.eu/system/files/2022-01/edpb_guidelines_012021_pdbnotification_adopted_en.pdf)
- [EDPB, « Guidelines at a glance », violations de données (PDF)](https://www.edpb.europa.eu/system/files/2026-10/edpb_guidelines-at-a-glance_data_breaches_en_1.pdf)

Fichiers cités :
- `docs/etape-6/rapports/lot7-serveur-tour8-construit.md`
- `docs/etape-6/rapports/duree-score-verrou-soir-juridique.md`
- `(copie du lot 7) jeu/src/base/carte.ts`
- `(copie du lot 7) jeu/src/base/LISEZMOI.md`
- `(copie du lot 7) jeu/src/serveur/emporter.ts`
- `(copie du lot 7) jeu/CONTRAT.md`
- `docs/etape-6/sortie/si-les-donnees-fuient.md`
