J'ai écrit les deux livrables dans `docs/etape-6/`. Je n'ai touché aucun autre fichier et je n'ai rien commité. Ni Cohérence ni le Vérificateur ne les ont encore relus.

**Fichiers**
- `/home/user/elenchos/docs/etape-6/plan-etape2.md`
- `/home/user/elenchos/docs/etape-6/voie-rapide.md`

**Un fait à dire tout de suite au porteur.** Le fichier `jeu/ios/adresse-serveur.txt` est vide. Scalingo n'est donc probablement pas ouvert, et la fabrication pour TestFlight ne peut pas partir sans cette adresse : aucune version n'est encore arrivée sur son iPhone. Ses gestes de l'étape 1 passent en tête de l'étape 2. Le plus urgent est la partie Apple, car Apple répond sans délai connu à la demande d'accès à la clé de fabrication. C'est l'inconnu le plus lourd du calendrier, dans les deux pistes.

**Le découpage de l'étape 2, un travail par ligne** (jours de travail, un binôme Back-end et Front-end compte pour un)
- **2-0 · Socle** (2 à 3 j) : routes rangées par module, aide pour les transactions, phrases communes, `/dev/`, interface La Tablée complète, petits blocs, choix de l'écran, faux pont, harnais de test. Il garde aussi `contrat.ts`, `journal.ts` et les numéros de migration.
- **2-1 · Textes** (2 à 3 j) : import du lot, calendrier, les 32 contrôles, sans jamais lire les textes.
- **2-2 · Entrée** (4 à 5 j) : lien, carte de consentement, défi des trois textes, bilan, lien de créateur.
- **2-3 · Compte** (5 à 7 j) : pseudo, Apple, Google, e-mail (allumé avec le domaine), fusion d'un joueur provisoire, écran Rejoindre.
- **2-4 · Cercles** (4 à 5 j) : invitation, annonce d'arrivée, le créateur qui devine son invité, Le Cercle sans ses barres.
- **2-11 · iPhone** (2 à 3 j, en deux temps) : morceaux natifs (feuille Google, lien universel, code Apple pour la révocation), premier vrai passage vers TestFlight, testeurs extérieurs sans distribution automatique, pour tenir la règle de 15h.
- **2-5 · Deviner** (5 à 7 j, le plus délicat) : R8, R3, R4, carte « qui et pourquoi » en dernier, repère de la journée, journées J1 à J6 rejouées par le serveur.
- **2-6 · Répondre et attente de 18h** (3 à 4 j) : réponse en retard jusqu'à 18h10, phrase du jour, compte à rebours ; le bloc du message de 18h revient après la première révélation (fin de l'exception D-068).
- **2-7 · Révélation et titres du dimanche** (5 à 7 j) : étapes dans l'ordre, avis du cercle, jumeau, départs (D-067), reprise, fiche d'un texte, titres calculés avant le lundi 18h.
- **2-9 · Réglages et effacement** (4 à 6 j) : « Tout effacer » avec révocation chez Apple, « Qui, durée, droits », plus trois routes nouvelles (refus des mesures, emporter ses données, changer de pseudo) et l'écran de fin du test.
- **2-8 · Message de 18h branché** (2 j) : ce qui attend chaque joueur, noté au moment des gestes et seulement lu à 18h.
- **2-10 · Pages web et cercle de démonstration** (4 à 5 j) : N1, `/confidentialite`, page d'invitation TestFlight, fichier d'association, cercle du relecteur d'Apple.
- **2-12 · Vérification puis envoi à Apple** (3 à 5 j) : parcours de bout en bout, dix journées, WebKit, lisibilité de base, partie du porteur sur son iPhone, dossier d'Apple.

Le plan liste aussi :
- les mots qu'UX doit écrire, en trois lots datés (avant les vagues 1, 2 et 3) ;
- les choix à trancher avant de construire : voix sous le vote, forme du graphique de l'avis du cercle, jour affiché entre 18h et minuit ;
- les écrans sans maquette ;
- ce que seul l'iPhone du porteur prouve, et ce qu'il ne prouvera pas sans un second iPhone : l'annonce d'arrivée, le parcours d'un invité qui n'a pas TestFlight.

Deux propositions de Game design sont **à dire au porteur** :
- **Le porteur joue l'étape 2 dans un cercle de démonstration.** C'est la seule façon de jouer en ligne avec des proches inventés. Cela étend l'exception de D-065, point 3, à son propre usage.
- **Un cercle de démonstration naît avec des réponses au texte de la veille.** Le relecteur d'Apple trouve ainsi une manche à deviner dès son premier jour.

**Durée totale estimée**
- **Étape 2 : 3 à 5 semaines**, soit 45 à 62 jours de travail avec trois ou quatre travaux en parallèle, puis un à deux jours de relecture Apple (de mémoire). Le plan disait 3 à 4 semaines ; je le dis dans le document. Confiance moyenne à basse.
- **Voie rapide : 8 à 12 jours de travail de plus** (environ une semaine) : pause et sommeil, quitter un cercle, texte corrigé, Sans-Faute et phrase de la semaine, Moi réduit, et un travail « prêt pour les amis » (domaine, voie e-mail, nom et contact, base vidée, essai de restauration). Il faut aussi au moins 34 textes vérifiés avant le premier ami, au lieu d'environ 70.
- **Jusqu'aux premiers amis** : 7 à 12 semaines avec le plan actuel (mi-février à mi-mars 2027), 4,5 à 7,5 semaines avec la voie rapide (fin janvier à mi-février 2027).

**Ma recommandation : la voie rapide, avec six garde-fous.** Le gain est d'environ 3 semaines (entre 2 et 4), et elle coûte environ 15 à 25 € de moins (50 à 70 € contre 65 à 95 € jusqu'à la fin du test, si Scalingo s'ouvre début janvier). Elle ne demande aucune dépense nouvelle.
- **Pourquoi** : les réponses sont gardées dès le premier jour. Le long terme n'a presque rien à montrer avant la huitième semaine : les premiers curseurs nets vers trois mois, les tempéraments à huit semaines, le Pas de Côté après un curseur net. Seul l'écran d'un proche manquerait vraiment, trois ou quatre semaines. Et le plaisir de deviner de vrais proches, jamais prouvé (D-039), serait testé 3 semaines plus tôt.
- **Ce qu'elle touche, dit franchement** : D-062, point 1. Le porteur a dit « un test du jeu, c'est un test du jeu en entier », et ce ne serait pas le cas pendant trois ou quatre semaines. Elle modifie aussi le plan validé avec D-064, étapes 3 à 5.
- **Ses risques** : plus de défauts chez les amis, mises à jour faites avec de vraies réponses dans la base, plus de feux verts pour le porteur. Côté Apple, la relecture complète est la même dans les deux pistes. Mais si Apple refuse une mise à jour, les amis restent sur le cœur du jeu.

Le document finit sur un QCM de trois options : voie rapide (Recommandé), plan actuel, ou variante en deux temps (un ou deux cercles d'abord). Il reste à le poser au porteur.