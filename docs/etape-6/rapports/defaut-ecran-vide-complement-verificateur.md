<!-- Vérificateur, le complément de l'écran vide, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le complément de l'écran vide : le verdict du Vérificateur

**VERDICT : OK avec corrections mineures (quatre retouches de mots). Le complément peut partir sans attendre le compte de Back-end.**

**Note de clarté : 8/10.** Le complément se lit sans connaître le projet. Deux phrases portent deux idées chacune.

## Peut-il partir sans attendre Back-end ? Oui.

**Les deux causes qu'UX voulait voir écartées n'existent pas dans la version qui part.** J'ai vérifié dans le dépôt, sans me fier à la seule note en italique :
- les migrations s'arrêtent à `0022-relecteurs.sql` : il n'y a donc pas de table des places ;
- le délai de 21 secondes et l'écriture des places appartiennent à la règle prévue après Apple, qui n'est que sur une branche. Cela recoupe tout ce que j'ai lu du journal.

**Une troisième cause possible, que personne n'avait nommée, ne joue pas non plus : le réveil d'un cercle.**
- Je me suis demandé si la relecture pouvait figer le réveil du cercle là où l'ouverture ne le fait pas. Cela aurait rendu le cas systématique après « Continuer ».
- Ce que j'ai lu de `jeu/src/serveur/routes/deviner.ts` dit que non : avant 18h11, lecture et ouverture calculent le même jugement, sans rien écrire (lignes 162-163 et 755-758).
- C'est une lecture partielle, pas une preuve.

**Il reste donc une seule cause connue : la réponse d'un proche qui arrive entre les deux.** La quatrième phrase du complément dit cela. Avec la retouche 1 ci-dessous, elle reste vraie même si une autre cause apparaît plus tard.

**Le compte de Back-end reste utile, en parallèle.**
- Ce qu'il compte : sur le code d'avant la règle des places, dans les deux chemins, combien de mondes sans aucune réponse tardive donnent « refusé, puis présenté de nouveau, puis accepté ».
- S'il n'est pas à zéro, le cas n'est plus une coïncidence, et la recommandation se rejuge.
- Il reste alors une porte avant l'irréversible : « Je suis prêt. » vient après la question. Une ligne au porteur part avant ce moment-là.
- Le moteur tourne sans base. Un zéro y vaudra pour ce qu'il joue.

## Les huit contrôles

1. **Exactitude.** Conforme au rapport de Front-end, à une nuance près : « l'écran reste vide » est trop ferme. Front-end écrit que la correction peut l'éviter seule, selon le réseau (retouche 2).
2. **Décisions modifiées.** Aucune. La recommandation de D-188 est inchangée, et le texte le dit.
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler.
5. **Sur-promesses.** Bien tenu : « devrait », « lu dans le code, sans l'essayer », pas de « rare ». Un manque : la recommandation repose sur la gravité, pas sur la fréquence, et le texte ne le dit pas (retouche 3).
6. **Clarté.** Bonne. La dernière phrase utile porte deux idées (retouche 4).
7. **Format.** Conforme à D-082 : le message part seul, sans code ni sigle, et la question suit le « J'ai lu ». L'option recommandée est en premier.
8. **Niveau d'exigence et circuit.** UX a écrit, d'après Front-end. Cohérence a soulevé le point. Le circuit est tenu. Le refus d'UX de toucher la phrase « Pour vos proches » est juste, et meilleur que ma proposition : le porteur ne sait pas quelle version a son proche.

## CORRECTIONS PROPOSÉES

**1. Quatrième paragraphe.** Remplacer :
« Dans les deux cas, il faut aussi qu'un proche réponde au même instant, à une fraction de seconde près. »
par :
« Dans les deux cas, d'après notre lecture, il faut aussi que la réponse d'un proche, envoyée juste avant 18h, arrive à ce même instant, à une fraction de seconde près. »
- « Réponde au même instant » laisse croire qu'un proche répond après 18h.
- « D'après notre lecture » garde la phrase vraie si une autre cause est trouvée.

**2. Cinquième paragraphe.** Remplacer « Avec elle, l'écran Aujourd'hui reste vide. » par :
« Avec elle, l'écran Aujourd'hui peut rester vide. »

**3. Sixième paragraphe.** Ajouter une phrase à la fin :
« Nous ne savons pas non plus lequel arrive le plus souvent : ce cas, ou le défaut que la correction répare. »

**4. Avant-dernier paragraphe.** Remplacer par trois phrases :
« Notre recommandation ne change pas. Ce cas devrait se débloquer en allant sur Le Cercle puis en revenant. Le défaut corrigé, lui, oblige à quitter le jeu pour de bon. »

**5. Note en italique, qui ne part pas.** Ajouter à la fin :
« Vérifié aussi par le Vérificateur : migrations jusqu'à 0022 ; le réveil d'un cercle ne distingue pas la lecture de l'ouverture avant 18h11 (lecture partielle de `routes/deviner.ts`). Le compte de Back-end tourne en parallèle ; s'il n'est pas à zéro sans réponse tardive, une ligne part au porteur avant « Je suis prêt. » »

## CE QUI EST CORRECT, à ne pas retoucher

- L'ouverture : « un cas où elle fait elle-même apparaître l'écran vide ». C'est franc, sans dramatiser.
- Les deux chemins, dits en gestes du joueur.
- « C'était trop large : ce cas fait exception. »
- L'option 1 retouchée : elle ne promet plus « le jeu normal ne change pas ».
- La phrase « Pour vos proches », laissée telle quelle, et les raisons d'UX.
- Les trois remplacements prévus si le cas est reproduit avant l'envoi.
- La phrase proposée par UX pour la puce de l'annonce du lundi.

## Décisions antérieures touchées

- **D-188** : son message reçoit un complément, et son option 1 est retouchée. La recommandation est inchangée.
- **Ma passe précédente** : je retire ma demande d'ajouter « ou va sur Le Cercle puis reviens » à la phrase pour les proches. UX a raison.
- Aucune autre.

## Limites

- **Lu** : la section du complément et la question, les deux rapports, et quelques lignes de `routes/deviner.ts` sur le réveil.
- **Pas lus** : l'entrée D-188, `eveil.ts`, le code de l'interface.
- **Ma lecture sur le réveil est partielle** : des commentaires et deux appels, pas la fonction `eveilsDuJour`. Si elle est fausse, le cas peut être fréquent après « Continuer ». Le compte de Back-end, ou mieux un essai par les vraies routes, le dira.
- **Je ne sais pas sur quelle branche est le dépôt que j'ai lu.** « Migrations jusqu'à 0022 » vaut pour cet arbre. L'orchestrateur dit que c'est la branche principale.
- **« Le jeu arrête sa partie »** est une paraphrase d'UX que je n'ai pas pu vérifier : les mots de l'écran sont dans un dossier interdit.
- **Rien n'est essayé.** Ni le cas, ni le geste qui le lève, ni rien sur un iPhone. Le complément le dit au porteur.
- **Les deux fréquences sont inconnues.** La recommandation tient à la différence de gravité entre les deux écrans vides, pas à leur nombre.
- **Second regard, pas regard indépendant.**
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/message-defaut-ecran-vide.md (lignes 24 à 59)
- docs/etape-6/rapports/defaut-ecran-vide-h7-front-end.md
- docs/etape-6/rapports/defaut-ecran-vide-complement-ux.md
- jeu/src/serveur/routes/deviner.ts (recherche sur le réveil)
- jeu/src/base/migrations/ (liste)
