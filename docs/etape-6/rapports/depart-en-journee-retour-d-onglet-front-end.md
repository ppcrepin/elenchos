<!-- Front-end, le retour d'onglet et H7, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le retour d'onglet et H7 : Front-end

**En bref.** (1) **En partie.** L'ouverture est la même que dans H7. La lecture neuve ne part pas au même moment, et le chemin est plus étroit que « un passage commencé avant 18h ». (2) L'ordre de retour ne change pas l'écran final. Une phrase de mon rapport précédent est fausse et je la retire.

Lecture seule, rien n'a été joué. « `main` » désigne ici la branche de travail, « correction » le fichier de `orch-l28`.

## (1) Le retour d'onglet envoie-t-il la même chose que H7 ?

**L'ouverture : oui, quand elle part.**
- Le toucher de l'onglet dessine d'abord, puis charge (`app.js` l. 405-408).
- Ce premier dessin utilise la lecture gardée, sans regarder son âge (`aujourdhui.js` l. 255 et 271).
- Si cette lecture présente K non ouvert, l'ouverture part aussitôt (`main` l. 640-649, correction l. 657-666).
- La clé vient de la bascule de cette lecture, donc de la veille (`main` l. 310-313 et 643, correction l. 327-330 et 660).
- La clé ne part jamais au serveur. L'envoi ne contient que `{ cercle }` (l. 649 et 666). Pour le serveur, c'est la même demande que dans H7.

**La lecture neuve : oui, mais plus tôt que dans H7.**
- Retour d'onglet : la lecture d'Aujourd'hui part dans le même instant que l'ouverture, sans lecture de l'état avant (`app.js` l. 408, `ecrans.js` l. 58, `aujourdhui.js` l. 119).
- H7 (« Continuer ») : l'ouverture part avec une lecture de l'état. La lecture d'Aujourd'hui ne part qu'au retour de cet état, un aller-retour plus tard (`main` l. 740-745, correction l. 757-762 ; `app.js` l. 356-360 puis 399).
- Conséquence : au retour d'onglet, le serveur peut traiter la lecture neuve avant l'ouverture. Dans H7, c'est presque impossible.

**Le chemin est plus étroit que décrit.** L'ouverture ne part que si la lecture gardée présente K non ouvert et si la clé de K n'est pas déjà marquée (l. 646 et 663).
- Si le joueur a vu Deviner pour K avant de changer d'onglet, l'ouverture est partie avant 18h. La manche ouverte est gardée (`main` l. 273 et 215-218). Au retour, aucune ouverture ne part : seule la lecture neuve part.
- Le cas qui joue vraiment : la lecture gardée a été faite par le point de l'onglet, pendant que le joueur était sur Le Cercle ou Moi (`ecrans.js` l. 62-63 et 69-72, `aujourdhui.js` l. 194-200). Exemple : le jeu revient au premier plan à 17h50 sur Le Cercle, puis le joueur touche Aujourd'hui à 18h00:05.

## (2) L'ordre de départ et de retour

**Départ, dans cet ordre :**
1. l'ouverture de K ;
2. la lecture neuve, dans le même instant ;
3. après le refus reçu : une lecture de l'état, puis la relecture d'Aujourd'hui (`main` l. 284-287, correction l. 285-288 ; `app.js` l. 360 et 399).

**Retour.** Le refus et la lecture neuve peuvent revenir dans les deux ordres. La relecture du refus part toujours après la lecture neuve.

**Ce que le code en fait.** Les lectures d'Aujourd'hui sont numérotées, et une réponse n'est rangée que si aucune autre n'est partie depuis (`aujourdhui.js` l. 77, 82 et 120).
- La lecture neuve revient avant le départ de la relecture : elle est rangée. Aucune ouverture ne repart, parce qu'un geste est en cours (l. 646 et 663).
- Elle revient après : elle est ignorée.
- Dans les deux cas, la relecture du refus est la dernière rangée.

**Ce que cela change : rien pour l'écran final.**
- `main` : au dessin qui suit la relecture, K repart sous la clé du jour (l. 292-294 puis 643-649).
- Correction : le frein est posé après la relecture et porte son heure (l. 288-293 et 309-322). K ne repart pas (l. 661-663). L'écran reste vide jusqu'au chargement suivant. Je n'ai vu aucune relance par minuterie dans ce fichier.

**Je retire une phrase de mon rapport précédent.** J'avais écrit que la lecture lancée par « Continuer » ou par le changement d'onglet, si elle arrive après celle du refus, lève le frein toute seule. C'est faux pour les deux chemins.
- Retour d'onglet : la lecture neuve part avant la relecture. Elle est donc rangée avant elle, ou ignorée.
- H7 : la lecture de « Continuer » part aussi avant la relecture. Si son état revient après celui de la relecture, il est écarté et elle ne part pas du tout (`app.js` l. 365).
- Seule exception que je vois : une lecture de l'état qui échoue sur le réseau au milieu.
- Donc, avec la correction, l'écran vide ne se lève pas seul dans ces deux chemins. Il faut un nouveau chargement : aller-retour d'onglet, retour au premier plan, réseau revenu.

**Ce que l'ordre change quand même, à trancher par Back-end.**
- Le serveur peut voir la lecture neuve avant l'ouverture. Cela ne compte que si `GET /api/aujourdhui` écrit quelque chose. Le commentaire du code le dit en lecture seule (`aujourdhui.js` l. 189) ; je ne l'ai pas vérifié côté serveur.
- Si la lecture neuve est rangée avant le refus et présente autre chose que K, le joueur voit cet écran un court instant. Puis la relecture le remplace.

**Pour la puce de Game design.** « Même ouverture, même clé de la veille » tient. Je propose d'ajouter deux précisions :
- la lecture neuve part en même temps que l'ouverture, sans lecture de l'état ; un seul ordre est joué ;
- le chemin ne joue que si K n'a pas été montré sur Deviner avant 18h.

## Décisions antérieures touchées

- Aucune décision du porteur.
- Mon rapport `docs/etape-6/rapports/defaut-ecran-vide-h7-front-end.md`, paragraphe « Ce que la correction peut éviter » : à corriger, voir ci-dessus.
- Le rapport `docs/etape-6/rapports/depart-en-journee-sixieme-cas-game-design.md`, partie 1 : il reprend cette phrase (« la seconde, si elle arrive après, lève le frein toute seule »). À corriger aussi.

## Limites

- **Rien n'a été joué.** Les ordres de retour sont déduits du code, pas observés.
- **`app.js`, `ecrans.js` et `aujourdhui.js` n'ont été lus que dans la branche de travail.** Dans `orch-l28`, une recherche montre les mêmes lignes aux mêmes numéros ; je ne les ai pas relus en entier.
- **`client.js` non relu.** Une recherche n'y trouve aucune clé contre les doublons ; je n'ai pas lu comment il envoie.
- **L'ordre de traitement par le serveur** de deux demandes parties dans le même instant n'est pas garanti. C'est à Back-end de dire s'il compte.
- **Le cas d'une lecture qui échoue sur le réseau** au milieu de la suite n'est pas déroulé jusqu'au bout.
- **`docs/decisions.md`, `docs/projet.md` et `docs/vision.md` n'ont pas été relus**, faute de temps. Mon agent l'exige : Cohérence doit relire ce rapport.
- **À observer avec de vraies personnes :** combien sont sur Le Cercle ou Moi à 18h et touchent Aujourd'hui dans les trente secondes.
- Je n'ai rien écrit ni modifié. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni parmi les rapports `tension-t-*`.

Fichiers lus :
- `.claude/agents/frontend.md`
- `jeu/public/ecrans/deviner.js`
- `.claude/worktrees/orch-l28/jeu/public/ecrans/deviner.js`
- `jeu/public/ecrans/aujourdhui.js` (l. 48-202 et 236-284)
- `jeu/public/app.js` (l. 352-409)
- `jeu/public/ecrans.js` (extraits autour des l. 53-72)
- `docs/etape-6/rapports/depart-en-journee-sixieme-cas-game-design.md`
- `docs/etape-6/rapports/defaut-ecran-vide-h7-front-end.md`
