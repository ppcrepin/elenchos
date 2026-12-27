<!-- Rapport de Juridique (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : les deux points renvoyés, l'avis de Juridique

**Verdict en une ligne.** Je confirme les trois points. Rien de bloquant. Deux précisions de mots, une au journal et une au choix dans l'annonce.

Je n'ai rien écrit ni lancé.

## 1. « Pas de ligne due au père », et « est seulement plus précise qu'avant »

**Je confirme la lecture : aucune ligne de plus n'est due au père.**

- Aucun traitement ne change pour lui : ni une donnée, ni un destinataire, ni une durée, ni une finalité. Son accord du 23 décembre porte sur les traitements, pas sur la longueur du texte. La carte d'accord ne bouge pas.
- Le RGPD impose une nouvelle information quand la finalité change (art. 13.3) et une information exacte et claire (art. 5.1.a, art. 12). Retirer trois lignes qui ne le concernent pas va dans ce sens.
- Les trois lignes, relues dans `reglages.js` (l. 331, 383, 387) :
  - le Mac et l'App Store décrivent des faits qui ne lui arrivent pas ;
  - celle du relecteur d'Apple (« elle ne voit jamais un vrai cercle ») reste vraie pour lui. C'est une assurance, pas un traitement. La retirer ne lui ôte aucun droit, et elle reste sur la page publique.

**Je confirme les mots : « est seulement plus précise qu'avant ».**

- « en dit seulement plus qu'avant » serait faux pour lui : sur trois lignes, sa page en dit moins.
- « plus précise » couvre les deux mouvements : ce qui est détaillé et ce qui est retiré.
- La suite du message (« Elle détaille… Et elle dit… ») reste exacte sans nommer les trois lignes. Je ne demande aucun ajout.

**Correction, mot pour mot : aucune.**

## 2. « Le message de 18h passe par Apple… » : ma raison tient

Lu dans `jeu/src/serveur/routes/cercles.ts` (l. 192, 383, 747 à 858) :

- le texte de l'annonce porte le pseudo de l'invité (`messageArrivee`, l. 765) ;
- il part en clair dans le corps du message remis à Apple (`messageApnsArrivee`, l. 383 et 811) ;
- il part vers chaque iPhone de l'invitant abonné au message.

Donc « Apple peut la lire » est vrai pour un joueur de Chrome invité par un proche sur iPhone. La ligne reste.

**Trois précisions.**

- La formule de D-175 point 3, « par Apple et par le web », est trop large d'un mot. Ce sont deux voies distinctes, selon l'appareil. Correction au journal, mot pour mot : « l'annonce part vers chaque appareil de l'invitant abonné au message : par Apple vers ses iPhone, par le service du navigateur vers ses navigateurs ; rien s'il a coupé le message ».
- Le fait dépend de deux conditions : l'invitant a un iPhone, et son message est allumé. Hypothèse, non vérifiée : le porteur est aujourd'hui le seul invitant, sur iPhone. Si c'est le cas, la phrase est vraie pour chaque prochain invité.
- Une raison de plus de ne pas toucher la ligne avant la sortie : la ligne de Google s'accroche à son début (`WEB.n6.ajouts`, `apres: 'Le message de 18h passe par Apple'`, `jeu/web/textes-web.js`, l. 176).

**À surveiller, après la sortie.** Si un jour l'invitant joue dans Chrome, l'annonce passe par Google, chiffrée. Aucune ligne ne le dit pour l'annonce : la ligne de Google parle de « ce qui t'arrive », pas de ce qui part vers l'invitant. La page dit alors « Apple peut la lire », ce qui dit trop, pas trop peu. Non bloquant. À reprendre avec les deux réécritures « au choix ».

## 3. « La page : la partie y est. » : suffit pour la condition 5

**Oui.**

- Ma condition demandait le titre et ses deux lignes. Le geste ne fait lire que le titre.
- Le code lève l'écart : la partie est bâtie d'un seul bloc, titre et lignes (`jeu/src/serveur/pages.ts`, l. 180). Le serveur vérifie les mots au démarrage (l. 174). S'il en manque un, la version Chrome est éteinte et le titre n'apparaît pas. Titre vu, lignes présentes.
- Le porteur est le responsable du traitement : sa lecture vaut mieux que celle d'un agent.

**Au choix**, dans `docs/etape-6/sortie/annonce-lundi-28.md`, sans changer ce qu'il nous écrit. Après « La dernière partie doit s'appeler « Si tu joues dans un navigateur ». », ajouter : « Elle a deux paragraphes : le premier commence par « Ton navigateur garde », le second par « Dans un navigateur ». » À relire par UX. Je ne l'exige pas.

**À dire à l'équipe, pas au porteur.** S'il écrit « La page » :

- D-105 point 3 n'est pas remplie ;
- aucun deuxième proche n'est invité ;
- la correction se fait avant l'envoi à Apple, ou après sa réponse (D-163).

## Corrections, mot pour mot

- **Bloquant** : aucune.
- **À faire** : au journal, D-175 point 3, la formule sur les deux voies (partie 2 ci-dessus).
- **Au choix** : la phrase des deux paragraphes dans l'annonce (partie 3).

## Décisions antérieures touchées

- **D-175 point 4** : confirmé, mots compris.
- **D-175 point 3** : une précision de mots, sans changer le fond.
- **D-175 points 5 et 6, D-105 point 3** : le geste du porteur vaut ma condition 5. Les quatre autres conditions restent à constater.
- **D-163** (la ligne aux joueurs) : inchangée par cet avis.

## Limites

- **Lecture seule, rien lancé.** Je n'ai vu ni la page rendue ni un message réellement envoyé.
- **« Apple peut la lire »** : je m'appuie sur le fait qu'un message remis à Apple n'est pas chiffré de bout en bout. Le code ne chiffre pas le corps, mais je n'ai pas lu l'envoyeur lui-même.
- **« Chiffrée » par le web** : déduit des clés passées à l'envoyeur web (l. 846), pas lu dans cet envoyeur.
- **Qui invite aujourd'hui, et depuis quel appareil** : hypothèse, à confirmer par le journal ou par le porteur.
- **La page publique vue depuis un PC** : je suppose qu'elle est la même que sur un téléphone. Non vérifié.
- **Je n'ai pas relu** `projet.md`, `vision.md` ni le journal en entier, faute de temps : seulement D-175. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **RGPD cité de mémoire** (art. 5.1.a, 12, 13.3 ; connaissance arrêtée à mi-2026). Je ne suis pas avocat : les avocats du porteur peuvent confirmer la lecture du point 1.
- **À observer avec le père** : remarque-t-il que sa page a perdu trois lignes, et pose-t-il une question ? Si oui, une phrase suffit : « Trois lignes ne parlaient que de l'iPhone. »
