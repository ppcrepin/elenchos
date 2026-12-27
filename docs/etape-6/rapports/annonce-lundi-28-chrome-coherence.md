<!-- Rapport de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'annonce du lundi et D-175 : l'avis de Cohérence

**VERDICT : Compatible avec réserves.** Aucun constat bloquant, aucune ligne rouge touchée, aucune contradiction franche entre l'annonce et D-175. Six points sont à corriger avant l'envoi, tous de mots. Le plus lourd : l'annonce ne dit pas tout le contenu de la version.

Fichiers relus :
- `docs/decisions.md` (D-175, l. 4243 à 4263 ; D-094, D-102, D-105, D-163)
- `docs/etape-6/sortie/annonce-lundi-28.md`
- `(scratchpad) orch-annonce-lundi-diff.txt`
- `docs/etape-6/rapports/version-lundi-tests-tete.md`
- les rapports de Cohérence, du Vérificateur, d'UX et de Juridique cités dans le brief

## 1. Mes corrections (partie 9) sont-elles faites ?

Faites dans D-175 :
- les sources ; ce qui change (point 1) ;
- les quatre mentions « Modifie / Touche / Étend / Écart voulu » (point 2) ;
- les arbitrages avec les positions nommées et la vraie raison de « ici » (point 3) ;
- le fait de l'annonce d'arrivée, maintenant lu dans le code ;
- la lecture « pas de ligne due au père », confirmée par Juridique (point 4) ;
- ce qui se dit à la mise en ligne seulement (point 6) ; « D-105 point 3 remplie » n'est écrit nulle part ;
- « Assemblée » en « validé par délégation », rattaché à la question de D-173 point 4, avant un lien à un deuxième proche (point 7) ;
- dans l'annonce : la douzième partie nommée, et « Apple lira cette page ».

Pas faites, ou en partie :

**1.1. À corriger (journal). La page que lit Apple nomme « Chrome » et « Google ».**
- Mon rapport, partie 5 : « à écrire dans l'entrée ». Le Vérificateur, correction 7 : vérifier les notes au relecteur le jour de l'envoi.
- D-175 point 3 ne parle que d'Android.
- Ajouter à la fin du point 2 : « La page que lit Apple dit désormais « Chrome » et « Google », jamais Android. Juridique : passe au regard de la règle 2.3.10, risque faible, pas nul. Le jour de l'envoi, les notes au relecteur sont relues contre cette page. Ce qu'on répond à Apple si la question vient revient au porteur (D-102 point 3). »

**1.2. Mineur (journal). « Ce qui tient » n'a pas sa ligne.**
- Ajouter au point 2 : « Tiennent : la page `/`, identique à l'octet, version Chrome allumée ; D-099 ; D-109 ; D-113 ; D-102 point 3. »

**1.3. Mineur (journal). Point 6 : une réserve écrite comme un fait.**
- D-175 : « la présence de ces éléments dans la version en ligne est vérifiée par un agent outillé ».
- Rien ne montre que c'est fait. Écrire : « reste à vérifier par un agent outillé, avant d'écrire la phrase ».
- Les preuves que je demandais (fusion `c0331c3`, en ligne avec `b2ca1f0`, D-127 ; constats A et D) manquent : à remettre, ou à renvoyer à mon rapport, partie 9, point 9.

**1.4. Mineur (journal).** L'option de Juridique (le porteur lève D-105 point 3) n'est pas nommée. Ajouter au point 7 : « L'option de lever D-105 point 3 n'est pas posée au porteur. »

## 2. Décisions modifiées

### Signalées par le livrable
- D-105 point 3, D-094 points 2 et 3, l'écart avec D-163 : signalés, fidèles.
- Les chiffres de tests de D-163 : « Ces chiffres remplacent… » : signalé.
- La liste bornée : D-175 point 5 écrit « S'ajoute à la liste bornée ». Signalé, par délégation, comme « Je suis prêt. » l'avait été. Recevable : la page est publique, aucun secret ni compte (D-048).

### Signalées à moitié

**2.1. À corriger (journal et annonce). La liste bornée dit encore « Rien d'autre. »**
- D-163, précisé : « …sans capture. Rien d'autre. »
- Qui lit D-163 seul ne voit pas l'ajout. L'annonce, renvoi « Le contrôle », ne cite que D-163, D-048, D-120 point 2 et D-140 point 1.
- D-163, à la fin de ce tiret, ajouter : « (Complété par D-175 point 5 : « La page : la partie y est. », ou « La page ».) »
- D-175 point 5, écrire : « **Modifie D-163, précisé le 27 décembre (« Rien d'autre »), et s'ajoute à ce que borne D-140 point 1 (D-048, D-120 point 2)** ».
- Annonce, renvoi « Le contrôle », après « D-140 point 1 » : « ; le mot de la page : D-175 point 5 ».

**2.2. Mineur. Les mots de la ligne aux joueurs changent.**
- D-163 les fixe (« mots de Juridique corrigés après UX »). D-175 point 4 donne les nouveaux mots sans dire qu'il modifie.
- D-175 point 4 : « **Modifie les mots de la ligne aux joueurs de D-163** (« en dit seulement plus » devient « est seulement plus précise ») ».
- Annonce, renvoi « La ligne aux joueurs », ajouter : « ; D-175 point 4 ».

### Non signalées
Aucune autre trouvée dans les entrées lues.

## 3. L'annonce dit-elle tout le contenu (D-102 point 2) ?

Non, sur deux points.

**3.1. À corriger (annonce). La vérification au démarrage n'est pas annoncée.**
- D-175 point 1 : « au démarrage, le serveur vérifie la forme de tous ces mots ; s'il en manque un, le jeu démarre version Chrome éteinte ».
- Annonce : « Le reste est pour l'équipe : des tests et des outils, sans effet sur le jeu. » Ce n'est ni un test ni un outil : cela peut éteindre Chrome chez le père.
- Ajouter une puce à « Ce qui change sans se voir », avant la dernière : « Au démarrage, le serveur vérifie les mots propres à Chrome. S'il en manque un, il démarre sans la version Chrome ; l'iPhone n'est pas touché. Votre coup d'œil à Chrome le montrerait. »
- Réserve : « Votre coup d'œil à Chrome le montrerait » est ma déduction. Back-end confirme, ou la phrase part.

**3.2. À corriger (annonce). « Ces deux changements ne touchent pas l'application iPhone. »**
- `rapports/version-lundi-tests-tete.md`, partie 6 : `jeu/public/ecrans/reglages.js` change de 6 lignes. Ce fichier est embarqué dans l'application ; la fonction qui retire les trois lignes y est (l. 1061 à 1072), active seulement dans un navigateur.
- La version 26 envoyée à Apple porte donc ce code. L'annonce le dit déjà pour la raison écrite ; elle doit le dire ici.
- Remplacer par : « Ces deux changements ne modifient rien de ce que montre l'application iPhone. Elle embarque quelques lignes de code qui ne servent que dans un navigateur. »
- Si l'orchestrateur veut la version courte : « Ces deux changements ne modifient rien de ce que montre l'application iPhone. »

**3.3. À corriger (journal et annonce). Le commit testé n'est pas celui que citent D-175 et l'annonce.**
- D-175 point 5 et le renvoi de l'annonce : « `jeu/` de `d7752b4a` ».
- Le rapport des tests ne nomme que `afea2078` et `5a6b39ee`. Aucun fichier sous `docs/` ne dit que leur `jeu/` est celui de `d7752b4a`.
- Soit lancer `git diff --quiet d7752b4a afea2078 -- jeu/` et l'écrire. Soit remplacer dans D-175 par : « sur `afea2078`, dont le `jeu/` est celui de la tête (`git diff` vide sur `jeu/`, rapport de Back-end) ».
- Lié : `d7752b4a` applique le mineur m2 après la contre-revue. D-102 point 2 veut une version « qui a passé ses relectures ». Dire dans D-175 si ce commit a été relu, ou qu'il ne l'a pas été et pourquoi cela suffit.

**3.4. Mineur (annonce, renvois et partie équipe). Des références restées sur l'ancienne tête.**
- Renvoi « Aucune migration : […] identique de `462b647` à `9cdb6eb` ». Remplacer par : « de `462b647` à `afea2078` (`rapports/version-lundi-tests-tete.md`, partie 5) ».
- Partie équipe, « Le moment » : « 496 tests sans base sur `71955bcc` ». Ajouter : « refaits sur la tête : 499 (D-175 point 5) ».
- « Ce qui reste à faire », point 7 : « 27 fichiers ». Ajouter : « plus 8 fichiers depuis `9cdb6eb` ».

## 4. Contradictions entre l'annonce et D-175

**4.1. À corriger. Ce qui suit « La page ».**
- Annonce : « Si elle n'y est pas, nous cherchons pourquoi, et l'envoi à Apple attend notre réponse. »
- D-175 point 5 : « la correction se fait avant l'envoi à Apple ou après sa réponse ». L'envoi n'attend donc pas forcément.
- De plus, l'envoi est le geste du porteur (D-102 point 3) : l'équipe recommande, elle ne retient pas. L'annonce le fait bien six lignes plus haut (« Nous vous recommandons alors de n'envoyer… »).
- Annonce, remplacer par : « Si elle n'y est pas, nous cherchons pourquoi. Nous vous recommandons d'attendre notre réponse avant l'envoi à Apple. »
- D-175 point 5, ajouter : « L'équipe recommande au porteur d'attendre son diagnostic avant l'envoi ; l'envoi reste son geste (D-102 point 3). »

**4.2. À corriger (journal). « trois lignes fausses pour qui joue dans Chrome ».**
- Juridique, points renvoyés, partie 1 : la ligne du relecteur d'Apple « reste vraie pour lui. C'est une assurance, pas un traitement. »
- L'annonce dit mieux : « qui ne concernent que l'application iPhone ».
- D-175 point 1, remplacer « fausses pour qui joue dans Chrome » par « qui ne concernent pas qui joue dans Chrome (deux décrivent des faits qui ne lui arrivent pas ; celle du relecteur d'Apple reste vraie, et reste sur la page publique) ».

**4.3. Mineur (annonce, partie équipe). Une phrase se contredit dans le même paragraphe.**
- « ses corrections 1 et 2 sont ici, la 2 à confirmer par UX et Juridique », puis « Juridique […] confirme ».
- Remplacer par : « la 2 confirmée par UX et Juridique ».

**4.4. Mineur. Le nom de la page.**
- Titre de D-175 : « la page publique des données ». Annonce, après UX : « la page publique de confidentialité ». D-163 appelle « page des données » l'écran « Qui, durée, droits ».
- Titre de D-175 : écrire « la page publique de confidentialité ».

Le reste concorde : l'ordre des gestes, les mots exacts que le porteur écrit, la place « après Mentions légales », « Apple lira cette page », le message aux joueurs après « Chrome : la phrase y est. », aucune invitation annoncée avant la mise en ligne.

## 5. Lignes rouges, statuts, vocabulaire, hors sources

- **Lignes rouges (§9)** : aucune touchée. Les ajouts ne portent que des mots de confidentialité et un geste de contrôle.
- **Statuts** : « par délégation, renversable » tenu partout. Les deux réécritures de Juridique restent « proposées, non décidées ». Rien de réservé au porteur n'est décidé à sa place, sauf la tournure de 4.1.
- **Règle du message qui se lit seul (D-082)** : les paragraphes ajoutés au corps ne portent ni code de décision ni sigle.
- **Vocabulaire** : rien d'autre que 4.4.
- **Hors sources, hypothèses raisonnables** :
  - « le réseau de l'équipe ne joint pas l'adresse du jeu » : fait d'environnement, dit par l'orchestrateur, lu nulle part ailleurs ;
  - « touche F5 » : UX suppose un cache, sans l'avoir vérifié ; sans risque ;
  - l'adresse `https://elenchos.osc-fr1.scalingo.io/confidentialite` : le domaine figure dans 25 fichiers de `docs/etape-6` ; le chemin vient de D-175.
- **Inventions** : aucune.

## Décisions antérieures touchées

- D-163, précisé le 27 décembre : la liste bornée (« Rien d'autre »), les mots de la ligne aux joueurs, les chiffres de tests.
- D-105 point 3, D-094 points 2 et 3 : modifiés ou étendus, et dits.
- D-102 point 2 : tenue seulement après 3.1, 3.2 et 3.3.
- D-102 point 3 : à tenir dans la phrase de 4.1.
- Respectées : D-082, D-048, D-140 point 1, D-173 point 4.

## Limites

- **Sources lues en partie**, pour tenir six minutes. De `docs/decisions.md` : D-094, D-102, D-105, D-163 et D-175 en entier. D-140 point 1, D-048, D-120 point 2 et D-173 point 4 sont cités d'après les renvois, non relus. `docs/projet.md` et `docs/vision.md` non relus ; le §9 est passé de mémoire de ma relecture précédente.
- **Pas de `git`.** Je n'ai pas pu vérifier que le `jeu/` de `d7752b4a` est celui de `afea2078` (3.3), ni lire le diff des six lignes de `jeu/public/ecrans/reglages.js` : je m'appuie sur les lignes 1061 à 1072 du fichier.
- **Je ne sais pas si l'annonce est déjà partie**, ni si l'« allez-y » est donné. Si oui, les ajouts partent en complément avant « Je suis prêt. », et l'« allez-y » doit couvrir ce contenu.
- **La phrase proposée en 3.1** repose sur une déduction, à confirmer par Back-end.
- **Aucun test lancé, aucune page vue rendue.**
- Je ne juge ni la clarté ni le droit.
- Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Rien écrit.
- **À observer lundi avec le porteur** : trouve-t-il la dernière partie du premier coup, et lit-il « l'envoi attend » comme un conseil ou comme une interdiction ?
