<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : D-155, le rapport du Vérificateur

**VERDICT : OK avec corrections.** Les chiffres sont justes et la voie retenue est bien celle de Game design. Mais la règle du point 1 n'est pas applicable telle quelle par un outil, et l'entrée tait le prix que Game design annonce.

**NOTE DE CLARTÉ : 7/10.** L'entrée est courte et ordonnée, mais « l'écart » et « le frein » ne sont pas définis, et le point 1 se contredit à la lettre.

Livrable relu : `docs/decisions.md`, lignes 3861 à 3872.

## 1. Exactitude

Les cinq chiffres demandés sont conformes aux sources.

| Chiffre | Source | Verdict |
|---|---|---|
| 13 fois, 4 adoptés, 9 rejetés, jours 4 à 30 | `textes-jour-31-reprise-26.md`, ligne 25 | Conforme |
| 69 % | 9 / 13 = 69,2 % ; Game design, ligne 14 | Conforme |
| 67 % | deux tiers ; Game design, ligne 15 | Conforme |
| 103 candidates | `textes-jours-31-32-suppressions.md`, ligne 5 | Conforme, avec la nuance b |
| 20 janvier = jour 30 | Game design, ligne 35 (jour 31 = 21 janvier) | Conforme |

Quatre divergences, toutes mineures :

- **a. « 69 % aujourd'hui ».** Ce chiffre porte sur les jours 4 à 30, pas sur ce que les joueurs voient le 26 décembre. Le mot vient de Game design (ligne 14), mais il trompe dans un journal.
- **b. « Aucune des 103 candidates ne passe les autres règles ».** Contenu écrit « au jour 31 ». Il précise que 17 rejets tiennent à une règle « à confirmer » (C27), et que les tensions sont jugées par un seul lecteur (ses limites, lignes 64 et 65).
- **c. « Game design a pesé cinq voies ».** Le rapport en juge huit : les quatre de Contenu et quatre autres. Le point 3 de l'entrée en écarte d'ailleurs sept.
- **d. « Modifie l'application de la règle ».** Game design écrit « Ceci change la règle » (ligne 58). `produit.md` (ligne 150) dit « sur le lot servi, et non texte par texte » et « sinon, la forme est réécrite ». D-155 change ces deux points pour la phrase fixe : c'est la règle qui change. Cohérence tranchera.

## 2. Décisions modifiées

- Les modifications sont dites : la règle de `produit.md` validée avec D-041, et D-073 point 9.
- La délégation tient : D-102 point 1 couvre ce choix, et rien de D-102 point 3 n'est touché.
- Il manque le moment où `produit.md` reçoit la règle. D-154 le disait pour la sienne.
- Il manque que D-073 point 9 est encore « à ratifier ». Game design le note (ligne 61).

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler sur le fond : ni la promesse, ni le portrait, ni les points ne sont touchés.

Un point d'attention, non vérifié : le porteur joue (D-097, en-tête). L'entrée écrit le sens de l'indice et son taux (« phrase, donc rejeté », 69 %). `produit.md` donnait déjà ce sens pour le second essai. Je le laisse dans le journal, mais je le retire de la ligne dite au porteur.

## 5. Sur-promesses

- **a. « Le risque pour le joueur est faible », sans réserve.** Game design l'affirme, mais écrit aussi que l'effet « n'est pas mesuré » (ligne 92). Il pose une hypothèse à tester : un joueur qui croit le texte rejeté pourrait pencher sa réponse (ligne 24).
- **b. Le prix est absent.** Game design : « les bornes ne sont plus garanties sur chaque fenêtre », « 69 % aujourd'hui, peut-être plus » (ligne 55). L'entrée ne le dit nulle part. C'est le manque le plus sérieux.
- **c. Le taux pourrait déjà dépasser 69 % au jour 32.** C'est une déduction de ma part, non vérifiée. Contenu dit que le jour 32 bloque aussi et que le jour 33 redevient libre. Si le texte du jour 4 porte la phrase, il est donc adopté, et la fenêtre des jours 5 à 32 serait à 3 sur 12, soit 75 % de rejetés. Ce serait pile au seuil d'alerte du point 4, qui ne se déclenche pas.
- **d. « Aucune suppression rejetée n'entre tant que l'écart dure ».** C'est trop large. Une suppression rejetée placée assez loin, dont toutes les fenêtres sont dans les bornes, entre. Game design le dit mieux à Contenu : « dans la fenêtre » (ligne 82).
- **e. Les jours 31 et 32 restent vides.** L'entrée ne promet pas qu'ils sont pourvus, c'est bien. Mais elle ne dit pas qu'aucune fiche n'existe, ni que le seul candidat a deux points non établis.

## 6. Clarté

- « L'écart » n'est défini nulle part : c'est la phrase sous un tiers d'adoptés.
- Le point 1 demande trois lectures, pour la raison du contrôle suivant.

## 7. Format

Rien à signaler. Aucun QCM n'est requis sous D-102 point 1. La ligne au porteur est proposée plus bas.

## 8. Niveau d'exigence : la règle du point 1 face à un outil

Cinq cas sont mal couverts.

1. **Contradiction à la lettre.** La phrase 2 de la règle dit « n'entre que si […] au moins un tiers ». La phrase 3 permet d'entrer dans une fenêtre hors bornes. Une suppression adoptée qui fait passer une fenêtre de 4 sur 13 à 5 sur 14 reste hors bornes. La phrase 2 la refuse, la phrase 3 l'admet. L'intention est claire (Game design, ligne 76), pas la lettre.
2. **Les textes déjà au lot.** C'est le cas le plus grave. `construire.py` contrôle un lot entier, sans notion de texte « qui entre ». Les neuf suppressions rejetées des jours 4 à 30 portent la phrase et sont dans une fenêtre hors bornes dès qu'un texte arrive au jour 31. Appliquée à la lettre, la règle les bloque : rien n'est débloqué.
3. **« Éloigner » n'a pas de mesure.** Il faut dire : la part du côté qui manque.
4. **Le seuil de trois occurrences** de `produit.md` n'est pas repris. On ne sait pas si le texte qui entre compte dans les trois.
5. **Déplacement et retrait.** Game design garde le décalage d'un rang aux conditions de D-097 point 3 (ligne 84) : l'entrée l'a perdu. Le retrait d'une suppression adoptée, qui creuse l'écart, n'est prévu nulle part.

Deux points mineurs : le tiers exact (4 sur 12) doit passer, donc compter en entiers ; les fenêtres se comptent sur les textes présents au lot.

**Circuit.** Game design a contribué. UX n'était pas nécessaire : rien de visible à l'écran ne change. Contenu n'a pas relu la faisabilité (Game design, ligne 94), et l'essai sur une copie demandé par Game design (ligne 77) a disparu de l'entrée.

## CORRECTIONS PROPOSÉES

**C1. Point 1, la règle en gras : remplacer par**

> 1. **La phrase fixe reste une forme. Elle ne bloque jamais un texte qui ne la porte pas. Un texte qui la porte est jugé une fois, quand il entre au lot. Pour chaque fenêtre de 28 jours qui contient son jour, l'outil compte les textes à phrase, sans lui puis avec lui :**
>    - **avec lui, moins de trois textes à phrase : rien n'est exigé (seuil de `produit.md`) ;**
>    - **avec lui, au moins un tiers d'adoptés et au moins un tiers de rejetés (un tiers exact suffit) : la fenêtre passe ;**
>    - **sinon, la fenêtre ne passe que si la part du côté qui manque est plus haute avec lui que sans lui.**
>
>    **Le texte entre si toutes ses fenêtres passent. Un texte déjà au lot n'est jamais rejugé parce qu'une fenêtre a changé autour de lui. Un décalage d'un rang suit D-097 point 3 ; tout autre déplacement, et tout retrait d'un texte à phrase, repasse par Game design.**

Les phrases sur les textes déjà au lot et sur le retrait, et la lecture du seuil de trois, sont de moi. Elles suivent l'intention de Game design (« la règle juge le texte qui entre ») mais ne sont pas dans son avis. À confirmer par Game design et Contenu lors de l'essai sur une copie.

**C2. Point 1, deuxième puce : remplacer par**

> - Le frein demeure : dans une fenêtre où la phrase est sous un tiers d'adoptés (« l'écart »), aucune suppression rejetée n'entre. Une suppression adoptée y entre toujours ; elle résorbe l'écart.

**C3. Point 1, troisième puce : remplacer par**

> - Le risque pour le joueur est jugé faible par Game design, sans mesure : sur les jours 4 à 30, l'intuition « phrase, donc rejeté » tombe juste 9 fois sur 13 (69 %), pour une borne de 67 %. Deviner le vote ne rapporte ni point, ni titre, ni portrait (règles 10 à 14). Hypothèse à tester avec de vraies personnes : un joueur qui croit le texte rejeté pourrait pencher sa réponse.
> - Le prix : pour cette forme, les bornes ne sont plus garanties sur chaque fenêtre. L'écart peut durer, et grandir, par le seul vieillissement du lot (point 4).

**C4. Contexte : remplacer** « Aucune des 103 candidates ne passe les autres règles. Game design a pesé cinq voies » **par**

> D'après le tri de Contenu (un seul lecteur ; 17 rejets tiennent à C27, à confirmer), aucune des 103 suppressions adoptées ne passe toutes les règles au jour 31. Game design a pesé huit voies : les quatre de Contenu et quatre autres

**C5. Point 2 : remplacer** « Modifie l'application de la règle » **par** « Modifie la règle ». Ajouter après « selon cette règle » : « (D-073 point 9 reste à ratifier) ». Ajouter en fin de point : « `produit.md` reçoit cette règle à sa réécriture. » Cohérence dit sous quelle décision.

**C6. Point 4 : remplacer** « tombe sous un adopté pour trois rejetés » **par** « atteint un adopté pour trois rejetés ou moins ». Sinon une fenêtre à 3 sur 12 n'alerte pas. C'est un changement du seuil de Game design, à lui faire confirmer.

**C7. Point 5 : remplacer par deux points**

> 5. **Avant toute fiche**, Contenu relit la règle pour la faisabilité, la porte dans `construire.py`, puis refait l'essai sur une copie : les jours 31 et 32 acceptent un texte sans la phrase, et les jours 4 à 30 restent sans bloquant. Les jours 31 et 32 restent vides à ce jour : aucune fiche n'est écrite.
> 6. **Dit au porteur après coup**, en une ligne. Relue par Cohérence et par le Vérificateur (`etape-6/rapports/`, nom des deux rapports).

**La ligne pour le porteur** (sans codes, en « vous », sans le sens de l'indice puisqu'il joue) :

> Textes : les soirs du 21 et du 22 janvier restaient sans texte, parce qu'une règle d'équilibre refusait tout texte nouveau à cause d'une même phrase, celle des votes pour retirer un article. L'équipe a décidé que cette règle ne refuse plus que les textes qui portent cette phrase. Ces deux soirs peuvent donc recevoir un autre texte, qui reste à trouver. En échange, pendant quelques semaines, cette phrase laisse deviner le vote un peu plus souvent que la règle ne le voulait ; cela ne rapporte aucun point. Vous pouvez revenir sur ce choix quand vous voulez.

« Pendant quelques semaines » est une estimation de ma part : le point 4 la mesurera. Si l'orchestrateur veut une seule phrase, garder la deuxième et la troisième.

## CE QUI EST CORRECT

- Le titre, le statut « par délégation, renversable » et le renvoi à D-102 point 1.
- Les chiffres 13, 4, 9, 69 %, 67 %, 103, et le 20 janvier.
- La raison tirée de D-097 point 3, fidèle à sa lettre (« sans protéger aucun joueur »).
- Le point 3 : les sept voies écartées et leurs motifs suivent Game design.
- La liste de ce qui tient : D-097 points 1 et 3, D-073 points 5 à 8, C14, E9.
- Le point 4, sauf le seuil (C6).

## Décisions antérieures touchées

Aucune par ce rapport. C1 et C6 précisent l'avis de Game design au-delà de sa lettre : à lui faire confirmer.

## Limites

- **Je n'ai pas lu en entier** `decisions.md`, `projet.md` ni `vision.md`, faute de temps. J'ai lu D-155, D-154 (fin), D-097, D-102, D-073 point 9, la ligne 150 de `produit.md` et les trois rapports. Je n'ai pas lu D-028, D-041, D-142, C14, C27, E9 ni la règle 16 : ce que j'en dis vient des rapports.
- **Je n'ai pas ouvert le lot ni `construire.py`** (interdit, ou hors de mes sources). Le cas 2 du contrôle 8 est un raisonnement sur la lettre de la règle, pas un constat sur l'outil. L'essai sur une copie le tranchera.
- **Le 75 % du contrôle 5 c est une déduction**, qui dépend de la place des adoptés, que personne n'a donnée.
- **L'effet sur le joueur n'est pas mesuré.** Le test proposé par Game design (demander à 6 à 8 joueurs, après trois semaines, s'ils avaient une idée du vote) reste à faire.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
