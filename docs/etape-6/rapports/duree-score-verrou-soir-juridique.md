<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Juridique : la durée du score de l'invité, et le verrou du soir

Date : 24 décembre 2026. Je ne suis pas avocat. J'ai cité de mémoire le RGPD et trois textes du comité européen : les lignes directrices sur la transparence (WP260 rév.01, 2018), sur le droit d'accès (01/2022, version 2, 2023) et sur les violations (9/2022, 2023). Je ne les ai pas revérifiés en ligne aujourd'hui.

**Deux faits qui comptent pour tout ce qui suit**
- **Le score dit combien de réponses de l'invitant l'invité a trouvées.** Il ne révèle aucune opinion. C'est une donnée ordinaire, peu sensible, qui appartient d'abord à l'invité.
- **Le miroir, lui, ouvre à l'invitant les trois réponses d'entrée de l'invité.** Ce sont des opinions politiques (art. 9). Sa ligne en base ne garde que des nombres, mais c'est lui que la borne protège d'abord.

À 7 jours exactement, l'usage s'arrête. Dans le code, l'annonce et le miroir ne se lisent plus, et on ne peut plus parier. Le test le vérifie à la milliseconde. Il ne reste qu'une conservation, que seule la personne elle-même peut lire.

---

## 1. Les quatre phrases

**Réponse : les quatre sont exactes, et justes pour les deux personnes.**
- Le score ne vit que le temps de son but. On ne le garde pas plus longtemps pour attendre l'invitant (art. 5.1.c et 5.1.e).
- Tant qu'il est en base, l'invité le retrouve dans son fichier (art. 15). Le cacher reviendrait à cacher une donnée encore gardée.
- Passé 7 jours, l'invitant ne le retrouve pas dans son propre fichier. C'est juste : le lui donner rouvrirait le partage que la borne ferme (art. 15.4 au besoin).

**a. `CONTRAT.md`, ligne 210 : une correction à faire.**
- L'ajout crée une ambiguïté. « Sans compte, il part avec le joueur provisoire » suit maintenant une phrase dont le sujet est « le fichier » : on lit « le fichier part ».
- Trois autres retouches, plus légères :
  - « passage du ménage » : un ménage qui échoue n'efface rien, ce n'est pas un passage ;
  - « heure de Paris », comme à la ligne 848 ;
  - « Entre ces 7 jours et ce passage » au lieu de « D'ici là », qu'on peut lire « dès maintenant ».

Phrase exacte :
> « Non conservé » (D-006) : le bilan ne se montre qu'à la fin du défi. Seul le score reste en base, pour l'annonce à l'invitant. Il s'efface dès que l'invitant a vu l'annonce (`POST /api/vu { objet: 'annonces' }`). Sinon, 7 jours après la liaison du lien, l'annonce et le miroir ne se montrent plus à l'invitant, et le score s'efface au premier passage du ménage qui suit (chaque jour à partir de 4h, heure de Paris). Entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » de l'invité le donne encore. Sans compte, le score part avec le joueur provisoire.

Une réserve sur « seul ».
- Le rapport du septième tour dit que le bilan d'un joueur provisoire n'a pas été suivi.
- Mon hypothèse : sa session finit 7 jours après sa création, donc avant la fin des 7 jours du lien, et il ne peut plus rien lire.
- Un test tranche. S'il échoue, la phrase est fausse mais sans danger, puisque c'est l'invité lui-même qui lit.

**b. Ligne 848 : exacte.** Une retouche facultative : « dès ces 7 jours » se lit mal.
> score d'entrée effacé dès que l'invitant a vu l'annonce, sinon au premier passage du ménage qui suit les 7 jours après la liaison (passé ces 7 jours, l'annonce et le miroir ne se montrent plus à l'invitant)

**c. `carte.ts`, ligne 119 : exacte.** Même retouche facultative :
> Score d'entrée : jusqu'à la lecture de l'annonce par l'invitant, sinon jusqu'au premier passage du ménage qui suit les 7 jours après la liaison (passé ces 7 jours, l'annonce ne se montre plus), effacé avec l'invité ou à son départ

**d. Ligne 125 : exacte pour les écrans, avec un oubli.**
- Le fichier du créateur donne encore la ligne du miroir jusqu'au ménage : textes devinés, réponses trouvées. Je l'ai vu dans la copie principale de `jeu/src/serveur/emporter.ts`, lignes 212-213 ; je n'ai pas pu le vérifier dans la copie du lot 7.
- C'est juste : c'est son propre geste. Et c'est sans danger pour l'invitée : seulement des nombres, aucune de ses réponses.
- Mais la phrase doit le dire, comme la 2.4 pour le score. Fin de la chaîne proposée :
> … ou au départ du créateur. Passé ces 7 jours, il ne se montre plus au créateur ; jusqu'au ménage, seul le fichier « Emporter mes données » du créateur le donne encore

Une question pour Back-end, qui est une question de jeu et non de droit.
- La carte dit que le miroir part quand le créateur lit l'annonce.
- Si le miroir se joue après l'annonce, il faut confirmer que la lecture n'est envoyée qu'une fois le miroir fini.

Hypothèse : les chaînes de `carte.ts` ne sont jamais montrées aux joueurs. Si l'une l'est, « ménage » et « liaison » sont du jargon à remplacer.

**Pour l'avocat :**
- Le score est-il aussi une donnée de l'invitant, au point de devoir figurer dans son fichier ? Ma lecture : non, au titre de l'art. 15.4.
- Une asymétrie, dans l'autre sens. Le fichier de l'invitée ne contient pas la ligne du miroir, alors que les « erreurs subies » des comptes de la semaine sont dans le fichier de l'auteur de la carte. C'est défendable : il n'y a qu'un devineur, reconnaissable, donc art. 15.4. Niveau : à surveiller.

---

## 2. `donnees.md`, ligne 413

**Réponse : remplacer la ligne entière par celle-ci.**

> | Lien d'invitation (empreinte), avec l'accord de l'invitant (version, heure) ; score du défi ; miroir (combien de réponses d'entrée de l'invité le créateur a devinées, et trouvées) | 1 | Scalingo | Lien jamais servi : valable 7 jours. Le lien servi reste tant que le cercle existe ; il ne désigne plus personne après l'effacement ou le départ de l'invité. Lien de créateur : valable 7 jours. Score du défi : effacé dès que l'invitant a vu l'annonce. Sinon, 7 jours après la liaison du lien, l'annonce et le miroir ne se montrent plus à l'invitant, et le score part au premier passage du ménage qui suit (chaque jour à partir de 4h, heure de Paris : en temps normal, moins de 24 heures plus tard). Entre ces 7 jours et ce passage, seul le fichier « Emporter mes données » de l'invité le donne encore. Effacé aussi avec l'invité, ou à son départ du cercle. Miroir : part avec le score, ou au départ du créateur ; jusqu'au ménage, seul le fichier du créateur le donne encore | Proposé, à confirmer par UX ; `jeu/CONTRAT.md`, 2.4 ; D-118, point 3 (la limite des 7 jours attend le porteur) ; distinct des 7 jours de la ligne précédente |

Ce qui change, et pourquoi :
- **Le score** : la phrase de la 2.4.
- **Le lien et le lien de créateur** : « 7 jours au plus » et « effacé à son échéance » avaient le même défaut que le score. « Valable » les range sous la règle déjà écrite à la ligne 399 : une validité, effacée au passage suivant du ménage.
- **Le miroir** : il n'avait aucune ligne dans le registre, alors que la carte du code en a une. Il vit et meurt avec le score.
- La ligne 412 (« 7 jours au plus, session comprise ») a le même défaut. La règle générale de la question 4 la couvre.

**Pour l'avocat :** rien. L'analyse d'impact reprendra cette ligne.

---

## 3. Les textes publics

Lus : « Qui, durée, droits » (`docs/etape-6/sortie/juridique.md` et `jeu/public/textes/reglages.js`, copie principale), la page /confidentialite qui le reprend, l'écran de fin du défi (`entree.js`, ligne 80) et l'en-tête du fichier emporté (`emporter.ts`, copie principale).

**a. « Qui, durée, droits » et /confidentialite : aucun changement obligatoire.**
- **« Combien de temps »** ne donne aucune durée propre au score. Il tombe sous « tant que ton compte existe », qui est plus long que la réalité. Le texte promet plus de conservation qu'il n'y en a, jamais moins.
- **Les « 7 jours »** (invité sans compte, trace du message) se lisent en jours. Aucun texte public ne dit « au plus 7 jours ».
- **« Qui voit quoi »** dit une certitude là où il n'y a qu'une possibilité : « la personne qui t'invite les devine à son tour, puis les découvre », « elle apprend aussi combien des siennes tu as trouvées ». Mais l'invitée est prévenue d'un partage plus large que le réel. Son accord reste éclairé.
- **L'écran de fin du défi** (« Tu as trouvé {n} réponses de {pseudo} sur 3. ») ne promet pas que l'invitant le saura. Rien à changer.

Ajouter la borne des 7 jours dans « Qui voit quoi » serait utile. Le moment dépend de la décision du porteur sur l'annonce passé 7 jours (D-118, point 3) :
- **Attendre la décision du porteur, puis ajouter la borne s'il confirme la perte passé 7 jours (Recommandé).** C'est une vraie garantie pour l'invitée sur ses opinions ; écrite trop tôt, elle deviendrait fausse.
- **L'ajouter tout de suite.** Elle devient fausse si l'option de Game design passe, puisque le miroir durerait plus de 7 jours.
- **Ne jamais l'ajouter.** C'est exact, mais l'invitée ignore que l'exposition de ses trois réponses est limitée.

Phrase pour la première option, qui remplace la phrase actuelle. La hauteur de la page est à mesurer par UX (D-112).
> Tes trois premières réponses : si tu es la première personne à rejoindre un cercle, la personne qui t'invite peut les deviner à son tour, puis les découvrir, jusqu'à 7 jours après ta première réponse à son défi. Tant que le cercle a moins de trois membres, elle peut aussi apprendre combien des siennes tu as trouvées. Quand tu invites quelqu'un, tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant même d'entrer dans le cercle.

Si l'option de Game design passe, il faut me reconsulter : les réponses de l'invitée seraient exposées plus de 7 jours.

**b. Le fichier « Emporter mes données » : une phrase recommandée.** Niveau : à traiter avant lancement, non bloquant.
- Pendant la fenêtre, ce fichier est le seul endroit où l'invitée voit son score. Rien ne lui dit ce que c'est, à quoi il sert, ni quand il part.
- Le fichier est sa voie d'accès (D-117, point 7 c), et le droit d'accès comprend la durée (art. 15.1.d).

Phrase pour `lire_ce_fichier` :
> « score_de_ton_defi » : combien de réponses de la personne qui t'invite tu as trouvées pendant ton défi. Il ne sert qu'à l'annonce de ton arrivée, faite à cette personne. Il est effacé dès qu'elle l'a vue. Sinon, 7 jours après ta première réponse au défi, elle ne peut plus le voir, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.

- Le nom de la clé vient de la copie principale : à recaler sur la copie du lot 7.
- Même remarque pour la clé « miroir » dans le fichier du créateur, si aucune phrase ne l'explique. Je n'ai pas pu le vérifier.

**c. Rien à changer** dans la notification d'arrivée (elle ne porte pas le score) ni dans les étiquettes de l'App Store (elles ne donnent pas de durée).

**Pour l'avocat :** la durée générale suffit-elle pour une donnée qui vit 8 jours au plus (art. 13.2.a ; WP260 demande une durée par catégorie) ? Ma lecture : oui pour la page des droits, pas tout à fait pour le fichier. D'où la phrase.

---

## 4. La fenêtre entre les 7 jours et le ménage

**Réponse : acceptable. Il faut une borne écrite, mais une seule, pour tout le ménage, dans le registre et pas dans les textes publics. Et il faut une alerte.**

Un exemple :
- Marie répond au premier texte le lundi à 10h. L'annonce et le miroir s'arrêtent le lundi suivant à 10h pile.
- Le ménage du mardi, à 4h, efface le score : 18 heures plus tard.
- Si elle avait répondu à 3h, l'effacement aurait lieu le même lundi à 4h : une heure plus tard.
- Si le ménage du mardi échoue toute la journée, le score part le mercredi à 4h : 42 heures plus tard.

Pourquoi c'est acceptable :
- L'usage s'arrête à l'instant exact. Personne ne voit plus le score, sauf Marie.
- La donnée est peu sensible.
- Le délai est court. Il est de même nature que la purge des copies de secours (« quatre semaines environ », déjà écrit dans la page des droits).
- Aucun texte ne chiffre une tolérance. La pratique admise est une purge régulière, à trois conditions : la règle est écrite, la donnée ne sert plus pendant le délai, et la purge est surveillée. Il faut pouvoir le montrer (art. 5.2).

Le vrai risque n'est pas ce jour de plus. C'est un ménage qui échoue sans que personne le sache.
- Alors toutes les durées deviennent fausses en même temps.
- La plus sensible en premier : les réponses d'un invité sans compte, des opinions politiques, promises effacées au bout de 7 jours.

Les options :
- **Une règle générale dans le registre, plus une alerte quand un jour passe sans ménage réussi (Recommandé).** Elle reste vraie dans tous les cas, et elle rend visible la seule panne qui compte.
- **Une borne chiffrée par ligne, « 7 jours et 24 heures au plus ».** Elle devient fausse dès que le ménage échoue : une promesse qu'on ne tient pas.
- **Effacer chaque donnée à l'instant exact, dans le code.** C'est coûteux, et le gain est nul : là où ça compte, l'usage s'arrête déjà à l'instant exact.

Phrase exacte pour `donnees.md`, à la suite de la phrase en gras de la ligne 399 :
> Sauf mention contraire, une durée de ce tableau est une échéance : la donnée part au premier passage du ménage qui suit, chaque jour à partir de 4h, heure de Paris, soit moins de 24 heures plus tard en temps normal. Quand une donnée doit cesser de servir à l'instant exact, sa ligne le dit (par exemple le score du défi). Un jour sans passage réussi du ménage est un incident : le porteur en est prévenu, il est réparé en priorité, et sa durée est notée.

Je ne sais pas si l'alerte existe déjà. Si elle n'existe pas, Back-end la construit. Niveau : à traiter avant lancement, non bloquant pour l'envoi à Apple.

**Pour l'avocat :** faut-il dire au public quand passe la purge ? Ma lecture : non. Phrase prête s'il le demande, pour « Combien de temps » :
> Ce qui arrive à son terme est effacé par un nettoyage automatique, qui passe chaque jour à partir de 4h.

---

## 5. Le verrou du soir restauré

**Réponse : ce n'est pas un problème. Il faut montrer ces lignes dans le fichier, pas les exclure.**
- **Ce que sont ces lignes** : les « Envois du message » du registre (ligne 421). Elles gardent l'abonnement, le jour, l'heure d'envoi, l'heure de réception, la réponse d'Apple et un numéro tiré au hasard, pendant 7 jours. Donnée ordinaire, rattachée au joueur par son appareil.
- **Ce ne sont pas de fausses lignes.** Ce sont les vraies, recopiées de la base perdue. Elles disent un fait vrai : ce soir-là, un message est parti vers cet appareil, à cette heure.
- **Les restaurer sert le joueur** : il ne reçoit pas deux fois le message (§2, un seul message par jour).
- **Les exclure rendrait le fichier faux.** Son en-tête dit « Ce fichier contient ce qu'Elenchos garde de toi ». C'est la même règle que pour la note des départs (D-117, point 7 c) et pour le score (revue du sixième tour, point 5).
- **Rien à écrire dans la page des droits** : « La trace de chaque message de 18h envoyé est gardée 7 jours » les couvre déjà.

Cinq conditions :
1. **Une copie exacte de chaque ligne**, numéro compris. Jamais l'heure de l'opération, jamais une ligne pour un message qui n'est pas parti.
   - Sans l'heure de réception, le fichier dirait « recu_le: null » pour un message bien reçu. Ce serait faux (art. 5.1.d).
   - Sans le numéro, une réception signalée après la réouverture ne se raccroche à rien.
2. **Seulement pour les abonnements encore en base après les deux rejeux.** Jamais pour quelqu'un qui a tout effacé depuis la copie.
3. **Le jour d'origine reste.** Les lignes partent 7 jours après, comme les autres : la restauration ne prolonge rien.
4. **La liste lue au pas 1 contient des identifiants de personnes.** Elle ne quitte pas la machine de l'opération, et elle est effacée au pas 5 avec les autres listes.
5. **Aucune marque « restaurée » sur la ligne.** Ce serait une donnée de plus, sans utilité pour la personne.

Phrase exacte pour le LISEZMOI, si la proposition est retenue :
> Les lignes du soir réinsérées sont les copies exactes des lignes de la base perdue : jour, sorte, heure d'envoi, heure de réception, réponse d'Apple et numéro. Elles ne sont réinsérées que pour les abonnements encore présents après les deux rejeux. Aucune n'est créée, ni datée du jour de l'opération. Elles paraissent dans « Emporter mes données » comme les autres, et partent 7 jours après leur jour, comme les autres. La liste lue au pas 1 est effacée de la machine de l'opération au pas 5.

Les options :
- **Restaurer et montrer (Recommandé).** C'est vrai, utile au joueur, et il n'y a rien de nouveau à dire au public.
- **Restaurer et exclure du fichier.** Le fichier mentirait sur ce que le jeu garde (art. 15).
- **Ne pas restaurer.** C'est légal, mais chacun reçoit le message deux fois.

Niveau : non bloquant.

**Pour l'avocat :** rien qui soit propre à ces lignes. Une question plus large figure dans les limites.

---

## Décisions antérieures touchées

Aucune décision du porteur n'est modifiée.
- **D-118, point 3** : non tranché ici. La phrase de la question 3 en dépend.
- **Appliquées sans changement** : D-117, point 7 c (le fichier dit ce qui est gardé) ; D-066, point 4 (les envois gardés 7 jours) ; la position de Juridique en D-118, point 3 (aucun score gardé pour attendre l'invitant).
- **D-112** : la phrase de la page des droits est à mesurer avant d'être posée.
- **`donnees.md`, lignes 399, 412 et 413** : ce sont des documents de l'équipe, pas des décisions. La règle de la ligne 399 (P-31) est complétée.

## Limites et doutes

- **Ce que j'ai lu.** Dans la copie du lot 7, seulement les lignes données. `emporter.ts`, `entree.js` et `reglages.js` sont lus dans la copie principale, qui peut différer. Le rapport du septième tour n'a pas de partie « Ce qu'il faut savoir » : je l'ai lu en entier.
- **Non vérifié** :
  - le bilan d'un joueur provisoire passé 7 jours (1 a) ;
  - le miroir effacé à la lecture de l'annonce (1 d) ;
  - si les chaînes de `carte.ts` sont montrées aux joueurs ;
  - si l'alerte du ménage existe ;
  - si le ménage tourne pendant une coupure du jeu.
- **Hors brief, à poser à Back-end.** Une restauration perd tout ce qui s'est passé depuis la copie. Le LISEZMOI rejoue les effacements et les départs. Je ne sais pas s'il rejoue aussi les choix des joueurs :
  - le refus qu'on compte leurs gestes (art. 21) ;
  - le message de 18h coupé (D-029) ;
  - un appareil retiré ou déconnecté ;
  - la marque de la carte refusée (D-118, point 2).

  Si ce n'est pas le cas, un joueur qui a refusé après la copie est de nouveau compté ou prévenu.
- **Pour l'avocat.** À mon sens, une restauration qui perd des données est une violation de disponibilité (art. 4.12). Elle se note dans le registre interne (art. 33.5), même quand rien n'est à déclarer à la CNIL. Une ligne serait à ajouter au LISEZMOI ou à la page « si les données fuient ».
- **Non traité, et grave** : la branche « restaurer quand même sans les journaux », où des personnes effacées reviennent (art. 17). À trancher par le porteur et l'avocat avant tout usage.
- **À tester avec de vraies personnes (UX)** :
  - une invitée qui lit son fichier comprend-elle « score_de_ton_defi » et sa phrase ?
  - « jusqu'à 7 jours après ta première réponse à son défi » rassure-t-il, ou inquiète-t-il ?

Fichiers cités :
- `(copie du lot 7) jeu/CONTRAT.md`
- `(copie du lot 7) jeu/src/base/carte.ts`
- `docs/etape-6/donnees.md`
- `docs/etape-6/sortie/juridique.md`
- `jeu/public/textes/reglages.js`
- `jeu/public/textes/entree.js`
- `jeu/src/serveur/emporter.ts`
- `docs/etape-6/rapports/lot7-serveur-tour7-construit.md`
- `docs/etape-6/rapports/lot7-serveur-tour6-revue-code.md`
