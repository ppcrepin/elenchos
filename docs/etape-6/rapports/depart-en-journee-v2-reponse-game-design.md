<!-- Réponse de Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La variante V2 : la réponse de Game design à Cohérence

**Recommandation en une ligne.** La réserve est juste et je ne sais pas la fermer proprement : je retire V2, on garde C telle quelle, par délégation, avec le chiffre dit au porteur sans l'adoucir, et un test « aucune certitude nouvelle » ajouté à C.

## 1. La réserve est-elle juste ?

**Oui, et j'avais tort sur deux points.**

- **L'élimination tient.** Dans une manche de trois cartes ou moins, toutes les réponses sont servies (règle 8, citée par Cohérence, que je n'ai pas relue). Avec V2, borne tenue, un visage partagé montré a forcément une réponse, donc une carte. Les cartes qui restent sont aux proches d'un seul cercle. S'il n'en reste pas, aucun d'eux n'a répondu.
- **L'aggravation tient aussi.** V2 écarte de la première manche tout proche partagé sans réponse enregistrée, donc aussi celui qui n'a simplement pas répondu. L'effet joue chaque soir pour qui ouvre dans les 21 secondes, pas seulement quand une réponse est en retard.
- **Mon erreur de fond.** J'ai écrit « une certitude sur qui a répondu, pas sur qui n'a pas répondu ». Dans une petite manche, la première donne la seconde.
- **Mon erreur de statut.** D-065 point 1 est une décision du porteur depuis D-069, pas un arbitrage d'équipe. V2 ne pouvait donc pas être adoptée par délégation.
- **Ce que cela change au raisonnement.** V2 fait payer un coût chaque soir pour éviter une perte que je suppose rare. Même avec un gain mesuré, l'échange est mauvais.

## 2. Peut-on la fermer sans rien faire bouger dans une manche ouverte ?

**Pas d'une façon que je signerais.** Trois pistes, aucune ne tient.

**Piste a : V2 seulement si la manche qui s'ouvre a au moins quatre réponses.**
- Elle ferme la certitude. Avec trois cartes à l'écran, le joueur ne sait pas s'il y avait trois réponses ou plus, donc aucun proche n'est désigné comme n'ayant pas répondu.
- Mais elle ne joue que dans un cercle où quatre proches au moins ont répondu. Les petits cercles, où une carte perdue pèse le plus, n'y gagnent rien.
- Il reste un penchant chaque soir (« ce visage partagé a sans doute répondu »), et deux conditions de plus dans la règle.
- Écartée : trop de règle pour un gain réduit aux grands cercles.

**Piste b : V2 seulement si la manche garde un autre visage sans carte.**
- Elle ne ferme rien. Dans l'exemple fictif de Cohérence, Léa est justement ce visage sans carte, et la condition est remplie. Hugo montré a répondu, la carte est donc la sienne, et Léa n'a pas répondu.
- Pour protéger Léa, il faudrait qu'un visage partagé reste ambigu. Or V2 retire exactement cette ambiguïté.

**Piste c, la mienne : garder le tirage invisible, mais le faire pencher vers la manche pas encore ouverte.**
- Elle remplace la certitude par un penchant, et garde la lettre « tirage invisible ».
- Mais elle ne réduit la perte qu'en partie, elle ajoute un réglage à justifier, et elle déplace un peu ce qu'on devine chaque soir.
- Écartée, pour la même raison d'échange : un coût de tous les soirs contre une perte supposée rare.

**Le test dédié, à ajouter à C quelle que soit la suite : « aucune certitude nouvelle ».**
- **Principe.** Sur les mondes au hasard, avec des ouvertures pendant le délai, on regroupe les mondes par ce que le joueur voit de sa journée : nombre de cartes et visages proposés, manche par manche.
- **Ce qu'il vérifie.** Si, dans un groupe, un proche a toujours répondu, ou n'a jamais répondu, cette certitude doit aussi exister avec le code d'avant D-187 sur les mêmes mondes. Sinon le test échoue.
- **Cas fixe, par les vraies routes.** L'exemple de Cohérence : « Amis » ouverte à 18h00:01 avec une carte et les visages de Hugo et Léa, « Famille » avec des cartes. Les deux mondes (carte de Hugo, carte de Léa) doivent donner le même écran.
- **Version faussée exprès.** V2 bornée, ajoutée aux 14 : le test doit la prendre. V1 aussi.
- **Pourquoi l'ajouter à C.** C ouvre la manche comme avant D-187, donc elle devrait passer. Je ne l'ai pas vérifié, et ce test protège toute retouche future de cette règle.

## 3. C telle quelle, ou le QCM au porteur ?

**C telle quelle, par délégation.** Ma partie 3 du rapport précédent tient, avec ces changements.

- **La condition 2 est remplie par ce rapport** : V2 a été examinée, et la raison de ne pas la faire est écrite.
- **La condition 1 reste due.** La ligne au porteur dit que, dans ce cas précis, plus de cartes sont perdues qu'avant la correction (53,8 % contre 19,0 %, sur des mondes inventés).
- **Je ne demande plus à Back-end de construire ni de mesurer V2.** Rien n'attend ce chiffre.
- **Le QCM part si le Vérificateur maintient sa lecture du point 8** (une manche vide que la règle 3 aurait évitée). C'est lui qui tranche la délégation.
- **Dans ce cas, je ne mets pas V2 dans le QCM.** Je ne propose pas au porteur une option qui affaiblit sa propre décision (D-065 point 1) pour un gain non mesuré. Les trois options de mon rapport précédent restent : carte qui peut manquer (recommandée), visage dans deux cercles, court écran d'attente.
- **Ce qui rouvrirait la question** : les deux compteurs proposés par UX, s'ils montrent avec de vrais joueurs que la perte n'est pas rare.

**À la question de Cohérence sur le départ en journée.** Oui, ce reste existe déjà avec D-187, sans V2 : la liste des décisions touchées de D-187 dit qu'un proche « reste non proposé dans l'autre jusqu'au 18h suivant ». Je le lis dans la lettre, pas dans le code.

## Décisions antérieures touchées

- **Mon rapport précédent** (`depart-en-journee-18h-pile-perte-game-design.md`) : je retire la recommandation de V2 et son critère d'adoption. Je corrige « certitude sur qui a répondu, pas sur qui n'a pas répondu » et « arbitrée par l'équipe ».
- **D-187 point 9** : inchangé, C reste la construction. Un test s'ajoute aux tests dus.
- **D-065 point 1 et D-069, D-011, règle 3 cinquième puce, règle 8, `produit.md`** : non touchés, puisque V2 est retirée.
- **D-187 point 8, D-102 point 1, D-110 point 3** : appliqués, sans les modifier.

## Limites

- **Lecture partielle, en 12 minutes.** Lus cette fois : la relecture de Cohérence et D-069. Je n'ai pas relu la règle 8 ni le code ; je m'appuie sur la citation de Cohérence.
- **« C passe le test » est une attente, pas un constat.** Si C échoue, c'est un défaut à traiter avant la fusion.
- **Le test par groupes d'écrans dépend de ce que Back-end peut observer dans ses mondes.** S'il coûte trop cher, le cas fixe et les deux versions faussées sont le minimum.
- **La piste a ferme la certitude sur le papier**, sur deux cercles. Je ne l'ai pas éprouvée au-delà, puisque je l'écarte.
- **« Rare » reste une hypothèse.** À observer avec de vraies personnes : la part des réponses données dans la dernière minute avant 18h, et la part des joueurs sur Deviner à 18h00:01 sans révélation.
- **La manche vide que la règle 3 aurait évitée reste**, dans les petits cercles. Je ne connais aucune variante qui la ferme sans attente à l'écran, sans toucher R8 et sans entamer D-065 point 1.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-v2-coherence.md
- docs/decisions.md (D-069)
