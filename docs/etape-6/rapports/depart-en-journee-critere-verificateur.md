<!-- Verdict du Vérificateur sur le critère corrigé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes corrigé : le verdict du Vérificateur

**VERDICT : OK avec corrections, non mineures. Le sens de la correction est juste et je n'y lis pas un critère qui glisse, mais il n'est pas validé tel quel : quatre points sont à écrire avant que Back-end le rejoue.**

**Note de clarté : 7/10.** Le rapport se lit bien pour l'équipe. Le critère lui-même n'est pas écrit assez précisément pour être rejoué d'une seule façon.

## 1. Corriger deux fois après le chiffre : honnête ici, mais pas encore protégé

**Ce qui plaide pour l'honnêteté.**
- Le sur-compte a été nommé par Back-end, pas par Game design, dans le rapport même du chiffre (« Ma lecture : la même vue finale porte la même certitude sous la référence »).
- La clause fautive est identifiable. « Ou si l'écran n'existe pas sous la référence » compte tout ce que porte un écran inconnu de la référence, même ce que la vue finale dit déjà.
- Game design se durcit ailleurs dans le même rapport : la cause 2 est reconnue comme un vrai défaut, la famille 102 comme l'état refusé à V1, et le « zéro par construction » est retiré.
- Les trois chiffres restent au rapport, et la délégation reste suspendue.

**Ce qui ne suffit pas. Les trois garde-fous ne gardent pas la partie nouvelle du critère.**

- **a. V1 et V2 ne prouvent plus rien sur ce point.** Game design l'écrit lui-même : elles sont prises « puisque leur vue finale fuit déjà ». Le critère le plus faible, « vue finale seule », les prendrait aussi. Rien ne montre donc que le critère corrigé voit une fuite par le moment.
- **b. Le critère a deux lectures possibles.** « Comparer tout ce que Marie voit sous C à la vue finale sous la référence » peut se faire à vue finale égale, ou monde par monde. Le premier rapport de Game design rejetait le monde par monde. Back-end a déjà dû écrire « quelle que soit la lecture que j'en ai faite ».
- **c. La question du tirage fait partie du critère.** Game design dit qu'elle « peut changer tous les chiffres, dans les deux sens ». Si elle est tranchée après la validation, c'est une troisième correction sous un autre nom.
  - Mon raisonnement à la main sur la famille 1, non vérifié dans le code : sous la règle 3 avec tous les tirages, si Hugo seul a répondu, le tirage peut l'envoyer dans « Amis ». La vue finale est alors la même (une carte, quatre visages, « Famille » sautée).
  - Hugo n'est donc pas « sûrement sans réponse », ni sous la référence ni sous C si sa réponse peut être en vol.
  - Si c'est exact, une part des 912 vient du tirage fixé, pas de la clause que Game design corrige. Son diagnostic de la cause 1 n'est alors pas établi. Sa propre question à Back-end (partie 4, point 4, deuxième tiret) le soupçonne.
- **d. Un recul discret entre les deux rapports.**
  - Premier rapport : une certitude « il n'a pas répondu » que la règle validée ne donne pas « n'est pas délégable : on le ferme, ou la question va au porteur ».
  - Second rapport, Limites : « ou l'équipe devra justifier la délégation pour une rencontre rare ».
  - C'est là que le critère pourrait glisser. La rareté n'est pas mesurée (mondes inventés), et D-065 point 1 est ratifié par le porteur (D-069).

**Un chiffre à faire expliquer par Back-end.** Sans réponse en vol, la vue finale seule donne 10 certitudes nouvelles. Avec toutes les combinaisons, elle en donne 8. Un sous-ensemble plus grand que le tout demande une ligne d'explication. Hypothèse : les certitudes « sans réponse en vol » sont calculées comme si Marie savait que rien n'est en vol, ce qu'elle ne sait pas.

**« Ce qui reste vrai » est à nommer plus exactement.** Game design dit que le penchant sur l'auteur d'une carte arrivée tard est « déjà nommé dans D-187 point 9 ». Le point 9 nomme l'affichage (« Rien à deviner » lu pendant le délai ne se relit pas seul), pas sa conséquence pour deviner. « Pas né avec C » est juste : D-187 dit « ce n'est pas un recul ». Une phrase de plus au reste ouvert suffit, sans question au porteur.

## 2. La délégation : trois objets, trois réponses

- **Le critère du test : équipe.** C'est un outil. Rien à demander au porteur.
- **La correction de la cause 2 : équipe.** Elle rapproche le code de la règle 3 validée (D-052). « La manche ouverte l'emporte » est déjà la lettre du point 9. Resserrer « ou nulle part s'il n'en reste aucune » touche une lettre déléguée, pas encore inscrite : Cohérence relit, cela suffit. Dès qu'il faut dire laquelle de deux manches sauver, c'est une règle nouvelle, donc le porteur (D-110 point 3). Game design le dit, je confirme.
- **L'adoption de C : je maintiens ma lecture du point 8.** Game design a raison sur le moment (au troisième chiffre), parce qu'un QCM posé avant serait mal formé. Mais la condition s'écrit maintenant, pour que je ne glisse pas non plus.
  - **Va au porteur**, en une question de plus dans le QCM déjà prévu après Apple, s'il reste après correction un seul des trois cas suivants, avec ou sans réponse en vol, rare ou non :
    - une manche sautée que le calcul unique aurait gardée ;
    - un proche partagé proposé nulle part alors qu'une manche a des cartes ;
    - une certitude « il n'a pas répondu » nouvelle.
  - **Reste à l'équipe** si les trois comptes sont à zéro. C ne fait alors que réduire une perte de D-187 (67,7 % devient 53,8 %, 13,9 % devient 0 %). La ligne au porteur dit le chiffre tel qu'il est : 53,8 % contre 19,0 % avant la correction, sur des mondes inventés.
  - **Issue probable : le porteur.** Game design écrit que la piste « ne ferme pas » les mondes où une réponse en vol contredit une manche ouverte.
  - Demander ne coûte rien. Rien ne fusionne pendant la relecture d'Apple, et le message du point 8 part de toute façon. C'est l'argument retenu par l'orchestrateur au point 8.
  - UX peut préparer la question dès maintenant, sur les trois options du premier rapport de Game design (garder, revenir en arrière, court écran d'attente).

## 3. La règle de décision : stricte sans réponse en vol, pas une règle avec

- « Sans réponse en vol : zéro exigé, sinon arrêt » est bon. Il manque ce que « arrêt » déclenche.
- « Avec réponse en vol : les exemples reviennent, classés par genre » est un renvoi, pas une règle. Sous le critère corrigé, tout ce qui reste est par définition ce que la règle validée ne dit pas. Il n'y a plus de « genre A » à y chercher.

## CORRECTIONS PROPOSÉES

À écrire avant tout nouveau chiffre, et à signer par Game design.

1. **Définition unique du critère**, à la place de « on compare ses certitudes sous C à celles de la vue finale sous la référence » :
   « On regroupe les mondes par tout ce que Marie voit sous C (chaque ouverture du délai, l'état de chaque cercle dans Aujourd'hui à 18h00:01, puis la vue finale). Une certitude est ce qui vaut dans tous les mondes et tous les tirages du groupe. Elle est nouvelle si, sous la référence, les mondes et tirages qui donnent la même vue finale ne la portent pas tous, ou si cette vue finale n'existe pas sous la référence. »

2. **Le tirage, fixé dans le critère** et non posé en question :
   « Marie ne connaît pas le tirage. Les certitudes se calculent sur tous les tirages possibles, sous C comme sous la référence. Tout proche peut être celui dont la réponse est en vol. »
   Si le coût l'interdit, Back-end le dit avant de rejouer, et on borne les familles, pas les tirages.

3. **Un quatrième garde-fou, V3 :**
   « Une variante faussée exprès, dont la vue finale est celle de la référence mais dont le moment désigne un proche (une manche ouverte à 18h00:01, puis une carte arrivée ailleurs). Le critère corrigé doit la prendre. "Vue finale seule" doit la manquer. Sinon le critère corrigé n'est pas validé. »

4. **Règle de décision**, à la place du point 7 de la partie 4 :
   « Le critère est figé. Aucune quatrième version : qui le conteste après le chiffre porte la question au Vérificateur, pas au critère.
   - Sans réponse en vol : zéro exigé au test d'égalité (ses trois points) et au critère corrigé. Sinon C ne fusionne pas. Back-end corrige sans règle nouvelle et rejoue le même critère, ou la question va au porteur.
   - Avec réponse en vol : zéro "il n'a pas répondu" nouveau, zéro manche sautée que le calcul unique aurait gardée, zéro proche partagé proposé nulle part quand une manche a des cartes. Alors C reste, par délégation, avec la ligne au porteur. Un seul cas dans l'un des trois comptes : on le ferme sans règle nouvelle et on rejoue, ou la question va au porteur. La rareté ne se plaide pas sur des mondes inventés.
   - Si le critère corrigé laisse plus d'une centaine de cas, le diagnostic de la cause 1 est faux : Game design le dit, et le critère ne bouge pas. »

5. **Ordre des travaux.**
   - D'abord, Back-end répond aux trois questions de la partie 4, point 4, et explique 10 contre 8. Aucun chiffre du critère à ce stade.
   - Ensuite, Cohérence et moi confirmons d'une ligne.
   - Enfin, la piste est construite et le critère rejoué.
   - La réponse sur « Amis est refusée » passe avant le reste. Si c'est un vrai refus, C rencontre le défaut de D-188, et la phrase du point 9 « que C ne fait jamais refuser » est fausse.

6. **Dans les Limites du rapport de Game design**, supprimer « ou l'équipe devra justifier la délégation pour une rencontre rare ». Garder « la question ira au porteur ».

7. **Au reste ouvert de D-187 point 9**, à l'inscription : « Une carte arrivée après une première lecture vide dit qu'elle a été écrite à la dernière seconde : un indice sur son auteur, qui existait avant D-187. »

## CE QUI EST CORRECT

- Le principe : comparer à ce que la règle validée laisse savoir en fin de journée, tout en gardant tout ce que Marie voit.
- Le jugement de la cause 2 : vrai défaut, famille 102 comprise.
- Le test d'égalité, indépendant du critère, étendu aux deux cas de D-187 où des places s'ajoutent.
- Les trois chiffres gardés au rapport.
- « Rien ne fusionne d'ici là ».
- Le zéro exigé sans réponse en vol.
- L'ajout de l'état d'Aujourd'hui à 18h00:01, qui durcit le critère.
- La délégation suspendue plutôt que supposée.

## Décisions antérieures touchées

- **D-187 point 9** : le critère du test et sa règle de décision sont précisés ; C n'est pas modifiée.
- **D-187 point 8, D-110 point 3, D-102 point 1** : ma lecture du point 8 est maintenue et étendue, sous condition écrite, à l'adoption de C.
- **D-065 point 1 (D-069), D-011** : tenus comme critère bloquant, non délégables.
- **Règle 3 (D-052)** : non modifiée.

## Limites

- **Sources non lues en entier**, dans les dix minutes visées : de `decisions.md`, seulement D-187 en entier, D-102, D-110 et D-065. Ni `projet.md`, ni `vision.md`, ni mes rapports précédents (`d187-verificateur*.md`). Ma « lecture du point 8 » est celle que résume D-187 point 8.
- **Ni le code ni `regles/cartes.ts` lus.** Le raisonnement sur la famille 1 est fait à la main sur la lettre de la règle 3, à confirmer par Back-end. S'il est faux, la correction 2 reste due, mais mon doute sur le diagnostic de la cause 1 tombe.
- **La définition proposée (correction 1) est ma meilleure lecture de l'intention de Game design.** Il doit la signer ou la corriger avant le chiffre, pas après.
- **V3 peut être difficile à construire.** Si aucune variante ne fuit par le seul moment, cela se dit, et le critère corrigé vaut alors « vue finale seule » en pratique.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts de l'équipe ; Cohérence relit en parallèle et je n'ai pas vu son avis.
- **Aucun chiffre ne dit une fréquence réelle.** À observer avec de vraies personnes : la part des joueurs sur Deviner à 18h00:01 avec deux cercles et un proche partagé, et la part des réponses fermées dans la dernière minute.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/verificateur.md
- docs/decisions.md (parties citées)
- docs/etape-6/rapports/depart-en-journee-certitudes-game-design-2.md
- docs/etape-6/rapports/depart-en-journee-certitudes-game-design.md
- docs/etape-6/rapports/depart-en-journee-corrections-revue-4.md
