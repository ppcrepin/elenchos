<!-- 18h00 pile, selon Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : 18h00 pile, selon Game design

**Recommandation en une ligne.** Retenir l'option de Back-end (15 s d'attente pour le seul proche sans réponse visible), avec un ajout : ouvrir une manche fixe tout, tout de suite. C'est une précision que l'équipe tranche par délégation, pas une question au porteur.

## 1. La gravité pour un joueur

**Combien de fois : rarement, mais au pire moment.** Il faut trois choses à la fois :
- un proche répond dans les toutes dernières secondes avant 18h ;
- sa réponse s'écrit après 18h ;
- le joueur ouvre le jeu avant qu'elle soit écrite.

Je ne peux pas chiffrer la fréquence : rien n'est mesuré. Deux choses la font monter, et ce sont celles que le jeu cherche :
- le rendez-vous de 18h fait répondre à la dernière minute et fait ouvrir le jeu à 18h00 ;
- plus il y a de joueurs à 18h, plus l'écriture tarde (selon Back-end, jusqu'à 10 s d'attente d'une connexion).

**Ce qu'il voit et ce qu'il perd, du plus courant au pire.** Exemple fictif : Marie, avec Hugo qui répond à 17:59:59, et Marie qui ouvre à 18:00:03.

| Cas | Ce que Marie voit | Ce qu'elle perd |
|---|---|---|
| Hugo n'est que dans un de ses cercles | Rien d'anormal : Hugo garde sa place et sa carte est servie quand elle s'écrit | Rien, sauf si elle ouvre la manche avant l'écriture |
| Hugo est dans « Amis » et « Famille », et l'un des deux a d'autres cartes | Hugo peut être placé dans « Amis », alors que la règle 3 l'aurait mis dans « Famille » pour ne pas la vider. « Famille » affiche « Rien à deviner dans ce cercle aujourd'hui » | Une manche sautée à tort |
| Hugo est dans les deux, et personne d'autre n'a répondu | « Rien à deviner » partout, toute la journée, alors que Hugo a répondu à l'heure | Sa seule carte du jour, donc toute sa partie |

Ce pire cas touche surtout les petits cercles, ceux où une carte fait la journée.

**Ce que cela ne fait pas.**
- Rien ne se révèle avant 18h : aucune ligne rouge n'est franchie.
- Aucune série n'est cassée et aucun titre n'est retiré.
- Selon la règle 6 telle que je la lis, la réponse de Hugo compte toujours pour son portrait et l'avis du cercle.

**Pourquoi corriger quand même.**
- La perte est silencieuse : personne ne peut la remarquer ni la signaler.
- Elle contredit la lettre de la règle 6 : une réponse fermée à 18h peut être servie.
- C'est un recul introduit par la correction : avant, le calcul suivant rattrapait.
- Elle grossit avec le succès du jeu.
- Le coût annoncé par Back-end est d'une demi-journée, et la correction n'est pas encore en ligne.

## 2. Les options, vues du jeu

**A. L'option de Back-end (recommandée, avec l'ajout ci-dessous).** Pendant 15 s, seul le proche sans réponse visible attend sa place.
- Elle ferme le pire cas : si aucune manche n'a de cartes, Marie ne peut rien ouvrir, donc attendre ne coûte rien.
- Elle ne demande aucune phrase d'explication au joueur.
- Elle laisse fixé tout ce qui est certain, donc la protection de D-187 joue dès 18h00:00.
- À 90 secondes : Marie retrouve la carte de Hugo. À une semaine et à trois mois : rien de visible, une cause de « jour vide » en moins.

**L'ajout que je demande : ouvrir une manche fixe toute la journée à cet instant, même avant 18h00:15.**
- Back-end nomme lui-même le reste ouvert : un visage sans place peut changer de manche pendant ces secondes.
- Je vais plus loin que lui : le visage peut bouger dès que la réponse de Hugo devient visible, puisque la règle 3 le recalcule alors comme répondant. Cela ne demande pas un changement de composition. C'est déduit des rapports, pas du code.
- Un visage qui quitte une manche ouverte est exactement ce que D-187 interdit (« rien n'apparaît dans une manche que j'ai ouverte »).
- Avec l'ajout, l'ordre de priorité est net : d'abord rien ne bouge dans une manche ouverte, ensuite une réponse à l'heure est servie.
- Ce qui reste perdu : la carte de Hugo, seulement si Marie a ouvert une manche avant l'écriture. C'est défendable : elle a commencé à deviner avec les réponses fermées à cet instant.

**B. Ne rien fixer du tout avant 18h00:15 : moins bien.**
- Le résultat est un peu plus pur, car la règle 3 se calcule d'un coup, avec tout le monde.
- Mais tout reste mobile pendant 15 s pour tous les proches, y compris ceux dont la réponse est certaine. Le défaut que D-187 corrige redevient possible dans ces secondes.
- Elle demande la même garde à l'ouverture d'une manche. Elle n'est donc pas plus simple.

**C. Borner l'écriture de Répondre : à écarter.**
- Une réponse envoyée à l'heure pourrait être refusée. Le joueur de 17:59:59 perdrait sa réponse, donc son portrait du jour et son assiduité.
- C'est punitif, bien pire qu'une carte non servie, et cela changerait la règle 6. Ce serait alors une question au porteur.

**D. Ne rien faire : à écarter**, pour les raisons de la partie 1.

**La durée.** 15 s ou 30 s, le jeu ne voit pas la différence dès lors qu'une manche ouverte fixe tout. Le chiffre est à Back-end.

## 3. Porteur ou équipe ?

**Équipe, par délégation (D-102 point 1).** Sur les quatre termes du critère de D-117 :
- ce qu'on joue : inchangé ;
- ce qu'on devine : rendu conforme aux règles 3 et 6 déjà validées, pas modifié ;
- ce qui se révèle : inchangé ;
- qui reçoit un titre : inchangé.

La promesse n'est pas touchée et rien n'est visible à l'écran. Le seul objet touché est le moment où la journée se fixe, qui était déjà un choix délégué. Une ligne au porteur après coup suffit, comme pour D-187.

**Lettre proposée pour la règle 3 de `regles.md`**, à faire relire par Cohérence, après « Elle se fixe la première fois que j'ouvre le jeu à partir de 18h » :

> Une réponse à l'heure peut finir de s'écrire dans les secondes qui suivent 18h : un proche dont je ne vois pas encore de réponse reçoit sa place à ma première demande après ces secondes, ou dès que j'ouvre une manche.

`produit.md` ne change pas : rien de cela ne se voit.

**Deux tests à ajouter à ceux de Back-end.**
- Une manche ouverte à 18h00:05 : aucun visage n'en sort et aucune carte n'y entre à 18h00:20.
- Le pire cas (proche partagé, aucune autre carte, lecture à 18h00:05) : sa carte est servie à 18h00:20.

## Décisions antérieures touchées

- **D-187 point 4 a** : précisé, pas renversé. « La première ouverture à partir de 18h » reste vraie, sauf pour un proche sans réponse visible, qui attend les premières secondes ou l'ouverture d'une manche. À inscrire comme précision décidée par délégation, renversable.
- **D-187 point 2** (lettre de la règle 3) : une phrase en plus, proposée ci-dessus.
- **D-187 point 5** : l'ajout « ouvrir une manche fixe tout » précise la construction. Back-end doit dire s'il tient dans ses 10 lignes.
- **Règle 6** (réponses fermées à 18h), **règle 3 / R8**, **D-010 point 1**, **D-011** (troisième exception), **D-065** : tenus, et mieux tenus qu'avec la correction seule.
- **D-102 point 1, D-117, D-110 point 3** : appliqués pour dire que la question ne va pas au porteur.
- L'option C toucherait la règle 6 : écartée.

## Limites

- **Lecture partielle.** En 15 minutes, je n'ai lu que D-187, les deux rapports demandés et les règles 1 à 8 de `regles.md`. Je n'ai lu ni `decisions.md` ni `projet.md` en entier, ni le code. Cohérence doit vérifier qu'aucune décision que je n'ai pas lue ne parle de ces secondes.
- **Fréquence non mesurée.** « Rare » est un jugement. Deux compteurs sans identifiant le remplaceraient par un fait : les réponses à l'heure écrites après 18h, et les premières lectures entre 18h00:00 et 18h00:15. Back-end et Juridique doivent dire s'ils sont permis.
- **Ouvrir une manche en moins de 15 s : je ne sais pas si c'est possible.** Je n'ai pas vérifié l'ordre des écrans à 18h. Si la révélation passe d'abord, l'ajout ne servira presque jamais, mais il reste la bonne garde. À confirmer par UX.
- **L'écran qui ne se relit pas.** Si Marie voit « Rien à deviner » à 18h00:03 et que l'écran ne se recharge pas seul, elle peut partir sans voir la carte arrivée à 18h00:20. Le serveur aura raison et la joueuse aura quand même perdu sa partie. Ce n'est pas un recul, c'était vrai avant, mais c'est à regarder par UX et Back-end.
- **Le visage qui bouge quand la réponse devient visible** est déduit des rapports, pas du code. Back-end doit le confirmer ou l'infirmer : mon ajout en dépend.
- **Reste ouvert, accepté** : une écriture de plus de 15 s, que Back-end nomme.
- **À observer avec de vraies personnes** : la part des réponses données dans la dernière minute avant 18h. Si elle est forte, ce sujet pèse plus que je ne l'estime.

Fichiers lus :
- `.claude/agents/game-design.md`
- `docs/decisions.md` (D-187, et les en-têtes de D-010, D-102, D-110, D-117)
- `docs/etape-6/regles.md` (règles 1 à 8)
- `docs/etape-6/rapports/depart-en-journee-revue-de-code.md`
- `docs/etape-6/rapports/depart-en-journee-corrections-revue.md`
