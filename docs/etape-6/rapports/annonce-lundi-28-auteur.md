<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La seconde mise en ligne du lundi 28 : le chemin aligné et l'annonce, le rapport de l'auteur

J'ai commité `48d6ca53` sur `claude/elenchos-project-clarification-pov5du`, sans pousser. J'ai ajouté les trois fichiers un par un.

## Ce que j'ai changé, fichier par fichier

**1. `docs/etape-6/chemin-app-store.md`**

J'ai gardé le style et la structure. Chaque changement cite « D-163, précisé le 27 décembre ». Une ligne d'en-tête en italique liste les parties touchées.

- **Partie 0.**
  - Point 2 : la 25 sert aux essais et au premier soir de jeu. La version envoyée est la suivante, sans doute la 26, jouée un soir avant l'envoi.
  - Point 3 : la cible ajoute la seconde mise en ligne du lundi matin et la nouvelle application sur l'iPhone avant midi.
  - Point 4 : plus de marge au-delà du 30, il faut un texte de plus par jour de retard.
  - Point 7 : deux redémarrages le lundi matin. La version minimale reste à 25.
  - Je n'ai pas touché au point 5 : il est écrit au conditionnel et reste vrai.
- **Partie 1.**
  - Dimanche : la 25 ne part pas chez Apple. J'ai ajouté deux replis. Si la 25 n'est pas installée dimanche, le porteur installe la 26 le lundi après 18h, à la place de la 25. Si le serveur du dimanche n'est pas en ligne avant 18h, la seconde mise en ligne attend avec lui le lundi 18h30.
  - Lundi : trois lignes nouvelles en tête du tableau (l'annonce et l'« allez-y » ; la mise en ligne et son contrôle ; la fabrication et l'installation avant midi). Les réglages passent après ce contrôle.
  - Lundi, suite : les captures ne se refont pas. J'ai ajouté les vérifications de l'équipe : la version en ligne est celle du lundi ; pour Juridique, le fichier de confidentialité de l'application à cinq types et les notes au relecteur. La vidéo et l'envoi se font avec la nouvelle application. La journée passe à environ trois heures et demie.
  - Replis : une puce « la nouvelle application n'est pas là avant midi ». La réparation d'un défaut part dans la nouvelle application.
- **3.1.**
  - « La version 25, et aucune autre » devient « La version suivante, sans doute la 26, et aucune autre ». J'ai écrit que ce point remplace celui lu par le porteur le 26 décembre.
  - Nouvelle puce : l'application suit le même ordre (le serveur d'abord, puis la fabrication) et n'écrit aucun numéro.
  - La version minimale reste à 25.
- **3.5.** « Après elle, l'application et la page disent la même chose » était devenu faux. J'ai ajouté les quatre lignes, l'écart de quelques heures et la ligne aux joueurs. J'ai écrit que « jamais ce qu'elle a répondu » dépend de la taille fixe et de l'absence de compression chez Scalingo. Puis : la carte d'accord ne change pas ; l'étiquette de confidentialité est tenue pour juste, à faire confirmer par Juridique.
- **3.6, les captures : elles ne se refont pas.**
  - Aucune des quatre ne montre « Qui, durée, droits ». Aucun mot qu'elles montrent ne change.
  - J'ai relancé l'outil sur la tête `9cdb6eb` avec le même `sortie/captures-textes.json` (inchangé depuis `08a5857`). Les quatre images et les quatre écrans bruts sont **identiques à l'octet** à ceux du dépôt, vérifié avec `cmp`.
  - L'outil n'a changé que dans deux commentaires. Sortie dans `(scratchpad) backend-captures-tete`.
- **Partie 4.** Deux puces nouvelles :
  - La seconde mise en ligne tombe dans la fenêtre du dimanche, mais la règle, lue à la lettre, ne la vise pas. J'y donne les trois conditions et l'attente possible jusqu'au lundi 18h30.
  - « L'ordre du lundi matin » : voir plus bas.
  - J'ai aussi ajouté la nouvelle application à « Ne sont pas visés ».
- **Partie 6.** Gestes nouveaux 6 bis (l'annonce et l'« allez-y »), 6 ter (Logs, iPhone, Chrome) et 7 bis (installer la 26 avant midi). Le geste 7 se fait après le 6 ter. Les gestes 10 et 13 se font avec la nouvelle application. Total : environ quatre heures et quart. Je n'ai rien renuméroté, car d'autres documents citent les gestes 3, 4, 7, 8 et 12.
- **Partie 9.** Point 1 : il faut la nouvelle application. Point 2 : il faut aussi la mise en ligne tôt, l'application avant midi, et il n'y a plus de marge au-delà du 30.
- **Renvois.** Un paragraphe sur cette mise à jour, avec les vérifications git faites.

**L'ordre que je propose pour le lundi matin :**
1. La mise en ligne, au début de la matinée.
2. Son contrôle des Logs, puis l'ouverture de l'application sur l'iPhone et un rechargement de Chrome.
3. La fabrication de la 26.
4. Pendant la fabrication, les deux réglages avec un seul redémarrage : c'est le second redémarrage du matin.

Cet ordre est le seul qui laisse la 26 arriver avant midi : elle ne se fabrique qu'après la mise en ligne. Il respecte les trois règles : l'alerte posée le matin, rien de 17h30 à 18h30, et chaque redémarrage quand personne ne joue dans Chrome.

Un seul redémarrage serait possible : poser les réglages sans redémarrer, puis laisser la mise en ligne les lire. Je ne le propose pas. Il mêle deux contrôles, change les gestes 5 et 6 du guide de l'alerte, et lie les réglages du porteur à l'heure de notre mise en ligne.

J'ai vérifié que le guide de l'alerte tient sur la version du lundi :
- Tous les fichiers qu'il cite sont identiques entre `462b647` et `9cdb6eb`, sauf quatre : `journal.ts`, `serveur.ts`, `client.js` et `reglages.js`. Leurs lignes citées se décalent, mais ce qu'elles disent ne change pas.
- Le contrôle sur le PC du geste 6 bis (la page `/api/etat` tapée à la main) reste tel quel. Cette adresse est refusée avant la taille fixe, et sa réponse part toujours sans elle.

**2. `docs/etape-6/sortie/alerte-du-nettoyage.md`** (une phrase pour le porteur)
- Dans l'encadré : « Ce lundi, faites ce guide après le contrôle de la mise en ligne du matin : le serveur redémarre donc deux fois, et le redémarrage du geste 5 est le second. »
- La ligne de date dit maintenant aussi « et du lundi 28 ».
- Au pied, une note d'équipe datée du 27 décembre dit ce que j'ai vérifié. Cela fait trois retouches au lieu d'une ligne.

**3. `docs/etape-6/sortie/annonce-lundi-28.md`** (nouveau, non relu)
- Construit sur le modèle du dimanche : introduction ; « Ce que vous verrez » ; « Ce qui change sans se voir » ; « Le moment » ; « La nouvelle application » ; « Chez Scalingo, et votre contrôle » ; « Une ligne pour vos joueurs ». Puis « Quand vous aurez lu, une question suivra », les renvois, et « Pour l'équipe » (d'où vient chaque paragraphe, ce qui reste à faire, les replis).
- Le corps ne contient aucun code de décision. Il ne demande ni secret, ni capture, ni nombre de la vraie base.
- Ce que le porteur lit dans les Logs : `migrations jouees` avec `"nombre":0`, `repli`, `textes importes`, `pret`. Il nous écrit « Les quatre mots y sont. » ou le mot qui manque.
- Ensuite, il ouvre l'iPhone et Chrome, puis nous écrit « iPhone : normal. Chrome : la phrase y est. »
- La ligne aux joueurs est le brouillon de Juridique, mot pour mot, marquée « encore à relire ».

## Ce qui reste à décider ou à faire relire

1. **Contenu, avant l'envoi de l'annonce.** Le lot de textes a changé entre la version du dimanche et la tête : les deux fichiers du lot n'ont pas le même objet git. Je l'ai comparé sans rien ouvrir. Le troisième mot attendu est donc `textes importes`. Une puce entre crochets du corps attend que Contenu dise ce que la version change au lot, et applique la règle d'exploitation des textes (le premier jour nouveau, et ce qui s'ouvre le soir même).
2. **Une ligne au journal, à mon avis indispensable, que je n'ai pas écrite.** Les phrases « iPhone : normal. Chrome : la phrase y est. », « iPhone » et « Chrome » s'ajoutent à ce que le porteur nous écrit, comme on l'avait fait pour « Les quatre mots y sont. ». C'est à faire par délégation.
3. **Attente jusqu'au lundi 18h30.** Le corps suit le journal : l'envoi passerait au mercredi 30. Mais selon la logique du lundi (jouer et envoyer le même jour), le mardi 29 semble atteignable. À trancher par vous.
4. **Le repli « la 25 pas installée dimanche ».** Installer directement la 26 le lundi après 18h, à la place de la 25, est ma proposition. Elle est à relire.
5. **Juridique, une ligne** : le code de la raison écrite qui dort dans l'application envoyée à Apple. Plus les deux vérifications du jour de l'envoi qu'il a demandées.
6. **UX** relit la ligne aux joueurs et la longueur. Le corps fait environ 1 030 mots au compte de `wc`, contre 980 pour l'annonce du dimanche. Coupes possibles en fin de « Pour l'équipe ».
7. **La note « Mise en ligne »** décrit encore la mise en ligne du dimanche, avec une migration et `"nombre":1`. Elle est à mettre à jour, ou à ne pas joindre lundi.
8. Les deux commits de la version suivante que Back-end n'a trouvés relus par personne (`0c0fd8cd`, `3e467f7b`) restent à relire, si ce n'est pas fait. Puis le circuit complet : Cohérence, puis le Vérificateur, sur le chemin, le guide et l'annonce.

## Limites

- Je n'ai lu de `docs/decisions.md` que D-102, D-140, D-144, D-145, D-163 et D-166, plus des passages de D-126. Je n'ai lu ni `projet.md`, ni `vision.md`, ni `produit.md`.
- Je n'ai rien ouvert sous `jeu/textes/`. Pour le lot, j'ai seulement comparé des objets git. Je ne sais donc pas ce qu'il porte.
- Les captures sont identiques sur ma machine, avec le même Chromium. Je n'ai rien regardé sur un vrai iPhone ni chez Scalingo.
- Le comportement de Scalingo à la modification d'un réglage (redémarre-t-il tout seul ?) reste non vérifié. L'ordre proposé n'en dépend pas.
- Les durées du lundi sont des estimations.
