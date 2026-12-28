# La lettre figée du critère : les cinq précisions d'écriture

*Inscrites par l'orchestrateur le 28 décembre 2026, avant tout chiffre sous la lettre figée (`depart-en-journee-critere-lettre-figee.md`). Elles viennent des deux confirmations (`depart-en-journee-critere-lettre-verificateur.md`, `depart-en-journee-critere-lettre-coherence.md`). Ce sont des précisions de mots, pas une nouvelle version : elles ne changent ni le critère ni la règle de décision, et elles lèvent des lectures doubles que les deux relecteurs ont nommées. Elles font partie de la lettre ; Back-end les applique telles quelles.*

1. **Article 5, premier cas** (Vérificateur, précision 1) : « La certitude est nouvelle si les couples (monde, tirage) **de la même famille** qui donnent V sous la référence ne la portent pas tous. » L'horaire n'est pas borné de ce côté : la référence est un seul calcul.
2. **Article 5, second cas** (Vérificateur, précision 2) : « Tout ce que le groupe rend sûr est nouveau. Les "il n'a pas répondu" entrent dans le chiffre 1 et bloquent ; ils sont aussi donnés à part. »
3. **Article 13, deuxième puce** (Cohérence, précision 1) : « zéro exigé au test d'égalité et au chiffre 1, les certitudes calculées sur tous les mondes (article 4), et seules comptées les paires dont le monde n'a ni réponse en vol ni réponse tardive ».
4. **Article 12** (Cohérence, précision 2) : « Dans V3, la phrase de l'article 2 (une manche ouverte garde ce qu'elle montrait à son ouverture) ne s'applique pas. »
5. **Article 9, premier compte** (Cohérence, précision 3) : il se mesure contre le calcul unique du moteur, pas contre la règle 3. Il reste bloquant. Toute ligne ou question au porteur dit « le calcul unique », jamais « la règle ».

**Pour la question au porteur, si elle vient** (Cohérence, réserve de statut) : « un court écran d'attente » est la construction A, écartée au point 9 de D-187 ; elle se présente comme écartée, avec ses raisons. « Revenir en arrière » doit dire s'il s'agit du code d'avant D-187 (le défaut confirmé au point 1 revient) ou de D-187 sans délai (la perte de 13,9 % revient).

## Second ajout : les ouvertures et le refus (avant tout chiffre)

*Inscrit par l'orchestrateur le 28 décembre 2026, après les réponses de Back-end sur le modèle (`depart-en-journee-reponses-modele.md`), la note de Game design (`depart-en-journee-ouvertures-et-refus.md`) et les deux confirmations (`depart-en-journee-ouvertures-verificateur.md`, `depart-en-journee-ouvertures-coherence.md`). Les articles 2 et 3 sont modifiés avant tout chiffre ; les articles 4 à 6 et 13 ne le sont pas (Cohérence, correction 1).*

6. **Article 3, les ouvertures.** À chaque heure, le modèle envoie toute ouverture que l'interface peut vraiment envoyer à cet instant, d'après la dernière lecture d'Aujourd'hui, et rien d'autre ; le serveur y répond d'après les réponses enregistrées à cet instant. **Condition avant le rejeu** (Vérificateur, condition 1) : Front-end donne par écrit la liste de ces ouvertures, pour l'application déjà installée, pour la version corrigée (D-188) et pour Chrome ; elle couvre l'ouverture qui part seule, celle qui suit une manche validée, le retour d'onglet, l'application fermée puis rouverte ; un chemin douteux est joué.
7. **Article 3, les horaires.** Un quatrième horaire s'ajoute : Aujourd'hui lu à 18h00:05, ouverture envoyée à 18h00:07. Le deuxième horaire (une seconde manche à 18h00:12) ne disparaît pas en silence : s'il est jouable par une validation rapide, le modèle la joue ; sinon le rapport dit pourquoi (Cohérence, correction 2).
8. **Article 2, le refus.** Une ouverture refusée par le serveur est un événement que Marie voit, relevé à part de « rien à ouvrir », et jugé par le critère figé. Le modèle suppose qu'elle relance l'application et voit la suite : la lecture la plus sévère.

**Si C continue de refuser** (Vérificateur, condition 2, qui rétablit la phrase signée « sinon C attend la correction de l'interface » ; Cohérence, corrections 3 et 4), trois choses, tant que le critère ne bloque pas :
- C n'est pas mis en ligne avant que la correction de l'interface préparée (D-188), si le porteur la retient, soit publiée ;
- le reste ouvert de D-187 point 9 nomme le cas : « pendant le délai, une ouverture peut être refusée, laisser Deviner vide sur une application non mise à jour et empêcher le joueur de répondre au texte du jour, tant qu'il n'a pas fermé et rouvert l'application ; ce chemin existe déjà dans le jeu en ligne » ;
- la ligne ou la question au porteur le dit.
