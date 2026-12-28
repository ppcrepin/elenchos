<!-- Game design, la piste pendant le délai, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test d'égalité : la piste pendant le délai, Game design

**Recommandation en une ligne.** Étendre la piste à chaque calcul est une correction sans règle nouvelle, à construire pour de bon et à rejouer sur le même test ; « une lecture ne fixe rien » reste vrai ; le refus ne se ferme pas et la suite déjà inscrite suffit tant que le critère ne bloque pas ; cela reste à l'équipe jusqu'au premier chiffre du critère.

C'est le chemin que l'article 13 prévoit : le test d'égalité ne fait pas zéro, donc C ne fusionne pas, Back-end corrige sans règle nouvelle et rejoue le même critère. Le critère ne bouge pas.

## 1. Correction ou règle nouvelle ?

**Correction.**

- **Ce que fait l'extension.** À chaque calcul, le jeu refait d'abord le calcul de toute la journée, avec les réponses enregistrées à cet instant et le même tirage. Il le garde s'il s'accorde avec les manches déjà ouvertes. Sinon, la manche ouverte l'emporte, comme aujourd'hui.
- **Elle ne choisit rien de nouveau.** Elle ne dit pas quelle manche sauver ni où placer un proche. Elle fait redonner au code le même résultat, que le calcul soit fait une fois ou trois.
- **Le défaut qu'elle ferme est un défaut de construction.** Sans réponse en vol, rien ne change entre deux calculs. Le joueur devrait donc voir la même journée. Aujourd'hui, l'ouverture d'une manche suffit à déplacer un proche dans une autre (famille 58). C'est le même défaut que la seconde cause, un calcul plus tôt.
- **Ce que le joueur y gagne, à 90 secondes** : sans réponse qui arrive, ce qu'Aujourd'hui lui présente ne change plus après une ouverture. À une semaine et à trois mois : rien de visible.

**« Pendant le délai, une lecture ne fixe rien » reste vrai, mot pour mot.**
- L'extension n'écrit aucune place à la lecture. Elle change la façon de calculer, pas ce qui est fixé.
- Une ouverture ne fixe toujours que ce qu'elle montre.
- Une réponse en vol reste comptée dès qu'elle est enregistrée. C'était le but de C.

**Une borne à écrire.** L'extension ne joue que tant que la journée n'est pas entièrement fixée. Une fois toutes les places écrites, aucun calcul ne change plus rien (D-187 point 2). Back-end signale que le signe qui déclenche la piste peut réapparaître plus tard dans la journée. Ce cas doit avoir son test.

## 2. La réserve de Cohérence sur V1 et V2 est-elle rouverte ?

**Non, d'après ce que je lis.**

- **V1 et V2 cachaient un visage selon que la réponse était enregistrée ou non.** L'extension ne regarde pas cela. Elle applique la règle 3 aux réponses enregistrées à cet instant, comme C le fait déjà à chaque ouverture.
- **Un proche sans réponse et un proche en vol restent traités de la même façon** tant que la réponse n'est pas enregistrée.
- **Aucun visage n'est retiré d'une manche qui s'ouvre.**

**Ce n'est pas une preuve.** Trois contrôles du texte unique le diront, et ils sont dus de toute façon :
- V1 et V2 toujours prises ;
- le cas fixe de Cohérence toujours au même écran, par les vraies routes ;
- le second compte de l'article 9 (proposé nulle part) à zéro.

## 3. Ce qu'il faut mesurer avec réponse en vol

**D'abord le test d'égalité, pour de bon.** La mesure à zéro vient d'une copie jetable. Elle se refait sur le code de la branche, sur les cinq lignes, H7 compris.

**Ensuite le critère du texte unique, tel quel.** C'est le premier chiffre. L'article 13 s'applique alors sans exception.

**À côté, quatre mesures pour comprendre, sans valeur de décision.**
1. **Combien de fois le calcul de toute la journée ne s'accorde pas** avec une manche ouverte, et ce que donnent les deux comptes de l'article 9 dans ces mondes-là. C'est là que le défaut peut subsister.
2. **La perte déjà chiffrée**, refaite avec l'extension : les réponses de proches partagés jamais servies, avec une manche ouverte à 18h00:01 (53,8 % avant) et sans ouverture (0 % avant, à garder).
3. **Le nombre de refus par horaire**, avant et après l'extension.
4. **Les tests de D-187 et les versions faussées exprès**, plus une nouvelle : la piste ramenée à « après le délai seulement ». Le test d'égalité doit la prendre.

## 4. Le refus

**Je suis Back-end : C ne peut pas cesser de refuser sans règle nouvelle. Rien à forcer.**

- Ses quatre façons enfreignent chacune une contrainte. Deux demandent de choisir quelle manche vider : c'est une règle nouvelle, donc le porteur. Une traite une réponse selon le moment où elle est enregistrée. La dernière revient à fixer dès la lecture, donc à perdre les réponses en vol.
- **La suite déjà inscrite suffit, tant que le critère ne bloque pas.** C attend la correction de l'interface si le porteur la retient. Le cas est nommé au reste ouvert de D-187 point 9. La ligne au porteur le dit.
- **Ce que voit le joueur avec l'interface corrigée**, d'après Front-end et le test de Back-end : l'écran passe de « Famille » à « Amis ». Ce n'est pas un écran vide. L'écran vide demande deux refus de suite pour le même cercle.
- **Deux choses restent dues.**
  - Le critère relève le refus comme un fait que Marie voit. S'il en sort un « il n'a pas répondu » nouveau, l'article 13 s'applique.
  - Le chemin « Continuer » n'a pas été joué par les vraies routes. Cohérence l'a demandé.

**Ce que C coûte maintenant, dit franchement.** Trois choses : des cartes perdues quand une manche s'ouvre pendant le délai, un chemin de refus que D-187 sans délai n'a pas, et un moteur plus difficile à expliquer. Si la question va au porteur, « D-187 sans délai » doit y figurer comme l'option simple, avec sa perte de 13,9 %.

## 5. Équipe ou porteur, et ce qu'on dit à Back-end

**Équipe, pour l'extension.** C'est une correction de construction, sur le chemin que l'article 13 prévoit. Je demande une confirmation d'une ligne à Cohérence et au Vérificateur sur « sans règle nouvelle », avant la construction.

**Rien de neuf pour le porteur à ce stade.** L'adoption de C se juge après le premier chiffre, selon l'article 13. Le refus est déjà dans ce qui lui est dit.

**À Back-end.**
1. Construire l'extension dans la branche : la piste à chaque calcul tant que la journée n'est pas entièrement fixée. Une lecture n'écrit toujours rien pendant le délai. Une ouverture ne fixe que ce qu'elle montre. La manche ouverte l'emporte.
2. Rejouer le test d'égalité : zéro exigé sur les cinq lignes, et zéro au second compte.
3. Ajouter deux tests :
   - une fois la journée entièrement fixée, aucun calcul ne change rien ;
   - le cas où le signe de la piste réapparaît plus tard dans la journée.
4. Ajouter la version faussée « piste après le délai seulement ».
5. Ne pas chercher à faire cesser le refus.
6. Jouer H7 et « Continuer » par les vraies routes.
7. Construire ensuite le moteur d'horaires complet, puis rejouer le critère. Les quatre mesures de la partie 3 vont au rapport, à côté.

## Décisions antérieures touchées

- **Le texte unique du critère** : inchangé. L'article 13 est appliqué : le test d'égalité échoue, donc correction sans règle nouvelle et rejeu.
- **D-187 point 9, construction C** : la piste passe de « après le délai seulement » à « à chaque calcul tant que la journée n'est pas fixée ». « Une lecture ne fixe rien pendant le délai » et « une ouverture ne fixe que ce qu'elle montre » sont tenus. La lettre pour la règle 3 est à relire par Cohérence à l'inscription.
- **Ma demande précédente à Back-end** (« dans le calcul d'après le délai seulement ») : je la renverse, et je le dis. Elle ne suffisait pas.
- **D-187 point 2** (« ma journée ne se refait pas ») : tenu, sous la borne de la partie 1.
- **D-188 et la suite inscrite sur le refus** : tenues, non modifiées.
- **Règle 3, R8 (D-030), D-065 point 1 (porteur, par D-069), D-011** : non modifiés. Aucune règle sur le choix d'une manche à vider n'est proposée.

## Limites

- **Lu cette fois** : le rapport de Back-end, en entier. Pas le code.
- **« Sans règle nouvelle » est mon jugement sur une description.** Je n'ai pas lu comment le serveur reconnaît le moment de la piste. Cohérence et le Vérificateur doivent le confirmer.
- **Le zéro vient d'une copie jetable**, et seulement sans réponse en vol. Avec réponse en vol, rien n'est mesuré.
- **Le défaut peut subsister** quand le calcul de toute la journée ne s'accorde pas avec une manche ouverte. C'est le critère qui le dira, pas moi.
- **La réserve de Cohérence** : je raisonne sur le papier. Les trois contrôles de la partie 2 tranchent.
- **Les horaires du test d'égalité sont ramenés à leurs suites d'ouvertures.** Le moteur d'horaires complet n'existe pas encore.
- **Rien n'a été vu dans un navigateur.** « L'écran passe de Famille à Amis » est déduit.
- **Seules 21 familles sur 150 ont trois cercles**, dont 11 avec une chaîne. Le défaut de ce rapport vient de ces chaînes. C'est un petit échantillon.
- **Aucun chiffre n'est une fréquence réelle.** À observer avec de vraies personnes : combien de joueurs ont trois cercles, et combien touchent « Continuer » juste après 18h.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu :
- docs/etape-6/rapports/depart-en-journee-refus-piste-egalite.md
