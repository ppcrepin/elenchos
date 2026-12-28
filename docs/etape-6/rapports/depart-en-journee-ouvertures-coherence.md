<!-- Confirmation de Cohérence sur les ouvertures et le refus, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les ouvertures et le refus : la confirmation de Cohérence

**Confirmées sauf : (1) la phrase « aucun article n'est réécrit » est inexacte, les articles 2 et 3 changent et cela doit s'écrire ; (2) le deuxième horaire ne doit pas disparaître en silence ; (3) la phrase proposée pour le reste ouvert oublie que le refus bloque aussi Répondre ; (4) le statut de la correction de l'interface (D-188) est mal dit.** Ce n'est pas une quatrième version déguisée. Le traitement du refus tient D-065 point 1.

Textes relus : `docs/etape-6/rapports/depart-en-journee-ouvertures-et-refus.md` et `docs/etape-6/rapports/depart-en-journee-reponses-modele.md`.

## Précisions, ou quatrième version ?

**Ce n'est pas une quatrième version du critère.** Les articles 4 à 6 (la certitude, la certitude nouvelle, ce qui bloque) et l'article 13 (la règle de décision) ne bougent pas. Aucun chiffre du critère figé n'a été calculé : Back-end l'écrit (« Aucun chiffre du critère corrigé n'a été calculé »). Rien n'est donc ajusté après un résultat.

**Mais ce sont deux changements du modèle, pas trois simples précisions.**

- **Le refus relevé à part (article 2) : une précision.** L'article 2 disait déjà « ce qu'elle montre, ou qu'il n'y a rien à ouvrir ». Le refus est un troisième cas que Marie voit. La lettre figée l'avait prévu (sa partie 2, « Si c'est un vrai refus du serveur »).
- **Le refus de l'univers restreint : une précision.** Il était déjà dans la lettre figée, et la réponse (c) de Back-end le confirme.
- **Les ouvertures (article 3) : un changement, dans deux sens.**
  - Il durcit : un quatrième horaire s'ajoute, le seul qui peut produire le refus.
  - Il restreint : seules les ouvertures que l'interface envoie sont jouées. Moins de scénarios, donc moins d'occasions pour C d'échouer.
  - La restriction est fondée : Back-end a trouvé que le modèle « ouvrait » des manches que l'interface n'ouvre pas. Elle est fidèle à l'article 2 (« ce que Marie voit »).

**Correction 1.** Livrable : « Aucun article n'est réécrit ». Source : l'article 3 reçoit un horaire et une nouvelle lecture de sa première ligne ; l'article 2 reçoit un événement. Correction : « les articles 2 et 3 sont modifiés avant tout chiffre ; les articles 4 à 6 et 13 ne le sont pas ».

**Correction 2.** Le deuxième horaire (une seconde manche à 18h00:12) suppose que Marie a validé la première en onze secondes. Game design écrit lui-même : « Je ne sais pas ce que l'interface permet d'ouvrir. » Deux garde-fous :
- Front-end confirme le chemin réel avant le rejeu, pas après ;
- si cet horaire est injouable par l'interface, le rapport le dit, avec la raison. Il ne disparaît pas en silence. S'il est jouable par une validation rapide, le modèle la joue.

## Le refus tient-il D-065 point 1 ?

**Oui.** Trois raisons.

- **Le refus est compté comme vu.** Il entre dans ce que Marie voit, donc dans ses certitudes (article 4). S'il rend sûr un « il n'a pas répondu » nouveau, l'article 13 s'applique : fermé sans règle nouvelle, ou porté au porteur. D-065 point 1 reste non délégable.
- **La lecture retenue est la plus sévère.** Le modèle suppose que Marie relance l'application et voit la suite.
- **La troisième contrainte donnée à Back-end protège D-065 point 1.** « Aucun traitement différent selon qu'une réponse est enregistrée ou non » est la leçon de V1 et V2. Et choisir quelle manche vider est renvoyé au porteur, comme il se doit : la règle 3 n'en dit rien.

Dans l'exemple de Back-end, le refus dit d'abord qu'une réponse vient d'arriver (Xavier). C'est du genre « il a répondu », parfois « auteur désigné » (article 7). Je n'ai pas trouvé, à la main, de cas où il désigne un proche sans réponse au-delà de ce que la vue finale dit déjà. Ce n'est pas une preuve : le critère le dira.

## Contradictions avec D-187 et statuts

- **D-187 point 9, « que C ne fait jamais refuser » : fausse.** Le retrait est demandé par le livrable. À inscrire au journal.
- **D-187 point 9, « Rien ne se voit à l'écran » et « les applications déjà installées en profitent » : affaiblis.** Game design le dit pour la seconde phrase. La première sert de motif à la délégation (« rien de nouveau ne s'affiche »). Elle reste vraie par rapport au jeu en ligne, plus par rapport à D-187 sans délai. C'est un élément de plus pour le Vérificateur, qui juge la délégation, et pour la ligne au porteur.
- **Correction 3 : la phrase du reste ouvert est incomplète.** Livrable : « une ouverture peut être refusée et laisser Deviner vide sur une application non corrigée ». Source, D-187 point 9 : sur le jeu en ligne, un joueur pris dans ce cas « ne peut plus atteindre Répondre ni envoyer sa réponse du jour », sauf à fermer l'application pour de bon et la rouvrir. Correction : ajouter « et l'empêcher de répondre au texte du jour, tant qu'il n'a pas fermé et rouvert l'application ». Cela touche « ce qu'on joue », pas seulement l'écran.
- **Correction 4 : statut de D-188.** Livrable : « la correction de l'interface déjà faite (D-188) ». Source, titre de D-188 : « Préparé par délégation ; l'ajout et l'envoi posés au porteur ». Correction : « la correction préparée (D-188), si le porteur la retient ».
- **D-065 point 1, règle 3, R8 :** non modifiés. Exact.

## Limites

- Lu cette fois : les deux rapports, et le titre seul de D-188. Je n'ai pas lu son corps, ni le code, ni le rapport de Front-end sur le chemin réel de l'interface.
- Je ne sais pas si le porteur a déjà répondu sur D-188. Ma correction 4 vaut selon le titre de l'entrée.
- « Le jeu en ligne a déjà ce chemin » vient de Back-end. D-187 point 9 le dit aussi (« atteignable, rarement »). Je ne l'ai pas vérifié dans le code.
- Le refus n'est montré que dans le moteur, avec un tirage écrit. Sa fréquence est inconnue.
- Mon examen de ce que le refus révèle est fait à la main, sur le seul exemple de Back-end.
- À observer avec de vraies personnes : la part des joueurs qui ont trois cercles et sont sur Deviner dans les 21 secondes.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
