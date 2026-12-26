<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : les jours 31 et 32 après D-155, le rapport de Contenu

## En bref
- La règle de D-155 est en place dans nos outils. Les jours 4 à 30 restent sans bloquant.
- **Jour 31 : une fiche écrite, en attente, non vérifiée.** Sur une copie, elle passe l'outil d'ajout, `construire.py` et le serveur.
- **Jour 32 : vide.** C'est le serveur qui le ferme : les jours 31 et 32 doivent contenir un amendement adopté dont le titre commence par « Supprimer ». Le stock n'en a aucun qui passe nos autres règles.
- **Vieillissement : la condition de D-155 point 4 est remplie.** Il faut revenir vers Game design avant d'ajouter un texte, y compris celui du jour 31.

## 1. La règle peut-elle être appliquée par un outil ?
Oui, à une condition : l'outil doit se souvenir des entrées. Sans cette mémoire, il rejugerait à chaque passage les textes déjà au lot, et le jour 31 se bloquerait de nouveau. J'ai donc ajouté un registre des 14 textes du lot qui portent la phrase. Ils y sont marqués « avant D-155 ».

Les trois phrases que je devais confirmer :
- **Textes déjà au lot** : la phrase tient. Ils sont au registre et ne sont jamais rejugés.
- **Retrait** : la phrase tient. Retirer un texte à phrase est bloquant, avec le renvoi « à Game design ».
- **Seuil de trois** : la phrase tient. Le compte inclut le texte qui entre.

Deux lectures restent à faire confirmer par Game design :
- « Toutes ses fenêtres » veut dire les fenêtres du lot déjà écrit. Un texte qui entre à la fin n'est donc jugé que sur la fenêtre qui finit à son jour. Les fenêtres suivantes ne le jugent jamais : c'est le vieillissement que D-155 accepte.
- Un texte de réserve qui devient texte du jour est traité comme une entrée, et donc jugé.

Une suggestion : aujourd'hui, tout déplacement de plus d'un rang est bloquant. C'est vrai même quand on échange deux textes de même issue et qu'aucun compte ne bouge. Game design pourrait dispenser ce cas.

## 2. L'outil
- **Commit `1742c510`** : `construire.py`, `planifier.py` (même règle pour les cases prévues), le registre `source/phrase-fixe.json` et `controles.md`. **Commit `e4eab772`** : une correction d'accord (« 1 adoptés » devenait « 1 adopté »).
- Ces outils n'ont pas de tests automatiques. J'ai donc fait sept essais sur une copie, avec l'ancienne et la nouvelle version :
  - un texte sans la phrase au jour 31, puis au jour 32 : l'ancienne version bloque, la nouvelle accepte ;
  - une suppression rejetée à phrase au jour 31 : refusée ;
  - une suppression adoptée à phrase : acceptée et inscrite au registre ;
  - un retrait et un déplacement : signalés « à Game design ».
- Sur le dépôt, les jours 4 à 30 restent sans bloquant. Le lot construit et les fiches sont identiques à l'octet. `controles.md` gagne trois lignes. Le contrôle du dépôt (`npm run controle`) est OK. Le serveur est OK pour les deux premiers jours possibles.

## 3. Les jours 31 et 32

### Jour 31 : une fiche en attente
- J'ai écrit la candidate « établie en partie » : `jeu/textes/a-ne-pas-ouvrir/source/en-attente/T46-<scrutin>.json`. Elle n'est pas vérifiée.
- Sur une copie :
  - l'outil d'ajout accepte ses quatre raisons ;
  - `construire.py` ne relève aucun bloquant ;
  - le serveur relève seulement les deux clés de confirmation attendues : un nom de pays dans le nom d'un organisme, et la répartition des tensions.
- **Premier point ouvert : le sort des dispositions secondaires.** Il reste non établi, car le site du Conseil constitutionnel et Légifrance sont refusés par le réseau. Les lignes et les raisons n'en parlent pas, et une note « Non établi » le signale. La fidélité dira si cela suffit.
- **Second point ouvert : la tension.** Seule la lecture à l'aveugle peut la trancher.
- Établi aujourd'hui sur les sources de l'Assemblée :
  - le vote porte sur le texte qui inclut deux amendements adoptés juste avant ;
  - la garantie sur le montant est celle que le ministre a énoncée en séance.
  L'article d'un autre code auquel le texte renvoie n'a pas été lu.
- Point faible connu : une raison parle des vérifications plutôt que de la mesure elle-même. Une raison de secours du même orateur est notée dans la fiche.
- **La table des cases prévues est à refaire à l'entrée.** Si on retire la case que la fiche remplace, `planifier.py` ne trouve plus aucun ordre. Si on la garde pour plus tard, il reste un bloquant de répartition dans la table. C'est un travail de table, pas une fiche du jour 33.

### Jour 32 : ce qui bloque exactement
- Le serveur compte deux formes : le premier mot du titre et l'objet du vote. Il ne compte pas la phrase fixe. Mais le titre « Supprimer » la recouvre presque : 16 titres « Supprimer » entre les jours 3 et 29, dont 14 portent la phrase.
- Dans la fenêtre des jours 5 à 32, en comptant les seuls jours écrits :
  - titres « Supprimer » : 4 adoptés sur 14 ;
  - amendements : 6 adoptés sur 20.
  Les deux sont sous le tiers. Les fenêtres 6-33 et 7-34 aussi.
- Il faut donc, sur les jours 31 et 32 :
  - un titre « Supprimer » adopté ;
  - un amendement adopté ;
  - au plus un article adopté.
- La fiche du jour 31 est un article. Le jour 32 doit donc être un amendement adopté dont le titre commence par « Supprimer ». Les essais sur le serveur le confirment. La table prévue place d'ailleurs ce type de texte au jour 32.
- **La phrase de D-155 « le serveur les accepte déjà » ne vaut que pour le jour 31.**
- La recherche :
  - j'ai examiné 433 amendements adoptés qui suppriment ou abrogent quelque chose ;
  - après les exclusions fixes (déjà au lot, dossiers des essais ou écartés, au moins deux groupes d'orateurs de fond par côté), il en reste 21 hors budgets et 28 dans les budgets ;
  - aucun ne passe ;
  - hors budgets, ils tombent sur : le voisinage du jour 30 (7), une réécriture et non une suppression (5), un débat technique ou de procédure (2), un écart déjà décidé par les passes précédentes (7) ;
  - dans les budgets : un budget rejeté ensuite, le dossier d'un essai, un écart déjà décidé, un ajout sans titre « Supprimer » fidèle, ou un vote de plus de 24 mois ;
  - les 103 suppressions d'un article entier déjà triées n'apportent rien de neuf au jour 32.
- Des pistes fermées par la seule phrase, l'une est la fiche du jour 31. L'autre reste bloquée par son sort final : la loi promulguée est illisible pour nous, le site est refusé par le réseau.

### Ce qui rouvrirait le jour 32 (pas à Contenu de choisir)
1. Un amendement adopté, avec un titre « Supprimer », voté à partir du 5 janvier. Le jour 32 se joue le 22 ou le 23 janvier.
2. Réécrire le titre de deux textes « Supprimer » rejetés, pas encore servis (jours 7 à 30), puis trouver un amendement adopté de n'importe quel titre pour le jour 32. C'est le remède que prévoit `produit.md`, et D-155 point 2 le garde pour le titre. Mais il oblige à reprendre des textes déjà vérifiés : c'est proche de la voie écartée par D-155 point 3.
3. Étendre au titre « Supprimer » le jugement à l'entrée de D-155 point 1. Cela modifie D-155 point 2 et le contrôle du serveur (Back-end).

## 4. Le vieillissement (D-155 point 4)
On regarde les fenêtres qui finissent aux jours 31 à 57, sans nouveau texte à phrase. Ce qui est compté : les adoptés parmi les textes à phrase.
- **Part la plus faible, dès trois textes : 1 adopté sur 5**, dans les fenêtres 16-43 et 17-44.
- **Fenêtres à un adopté pour trois rejetés ou moins, avec au moins quatre textes** :
  - 5-32 : 3 sur 12 ;
  - 9-36 : 2 sur 9 ;
  - 10-37 : 2 sur 8 ;
  - 16-43 : 1 sur 5 ;
  - 17-44 : 1 sur 5 ;
  - 18-45 : 1 sur 4.
- Avec le mot « sous » de Game design, au lieu de « atteint », il reste 9-36, 16-43 et 17-44.
- **La condition est remplie dans les deux lectures.** Il faut donc revenir vers Game design avant d'ajouter un texte, celui du jour 31 compris. Ce texte ne porte pas la phrase et ne change aucun de ces comptes.
- Une seule suppression adoptée à phrase, au jour 31 ou 32, ferait disparaître toutes ces alertes jusqu'au jour 58. Elle ouvrirait aussi le jour 32 au serveur. Le stock n'en a aucune qui passe les règles.

## Vérifications à lancer (orchestrateur)
Avant toute entrée de la fiche du jour 31, et après la réponse de Game design, lancer la vague 18 avec le modèle de relecture de D-071 :
- la fidélité : lignes, raisons, et les notes « Suite » et « Non établi » ;
- l'annotation à l'aveugle (la tension) ;
- le relevé ;
- le recoupement.

Je n'ai pas préparé les paquets de cette vague.

## Décisions antérieures touchées
- **D-155 point 1** : les trois phrases à confirmer tiennent dans l'outil. Deux lectures et une suggestion vont à Game design (section 1).
- **D-155, contexte et point 5** : l'idée que « le serveur les accepte déjà » est fausse pour le jour 32 (section 3).
- **D-155 point 2** : j'ai lu ce que compte le serveur. C'est le premier mot du titre et l'objet du vote, sans la phrase fixe.
- **D-155 point 4** : la condition est remplie.
- Je n'ai modifié aucune décision. `planifier.py` a été changé avec `construire.py`, pour rester cohérent. `FORMAT.md`, `docs/decisions.md` et `docs/produit.md` ne sont pas touchés.

## Fichiers
- Commits `1742c510`, `e4eab772` et `0f0666be` (fiche en attente et `ETAT.md`). Chacun avec ses seuls fichiers, ajoutés par `git add`. Rien n'est poussé.
- `jeu/textes/a-ne-pas-ouvrir/ETAT.md`, entrée « 26 décembre 2026 (suite 6) » : le détail, numéro de vote par numéro de vote.
- Fichiers de travail : `(scratchpad) contenu-32/` (essais, copie avec la fiche, listes de tri) et `(scratchpad) contenu-32-scripts/`.
- Trois fichiers non suivis sous `docs/etape-6/rapports/` ne sont pas de moi. Je les ai laissés tels quels.

## Limites
- Je n'ai lu ni la décision du Conseil constitutionnel, ni la loi promulguée, ni l'article de l'autre code. Leurs sites sont refusés par le réseau (un essai, sans contournement).
- Le risque sur la tension du jour 31 ne se lève qu'à la lecture à l'aveugle.
- Le tri ne voit que les orateurs du passage relié au vote, à partir de 300 signes. Une suppression rédigée autrement (« Rédiger ainsi… ») peut lui échapper. J'ai été seul à lire les 49 pistes restantes, et sept écarts reposent sur les passes précédentes.
- Les outils en Python n'ont que des essais par scénario, sans tests automatiques. Mes scripts n'ont pas été relus par un autre agent.
- Je n'ai pas cherché pourquoi la table ne se planifie plus après l'entrée.
- Ce rapport décrit des contraintes de forme qui laissent deviner l'issue des jours 31 et 32, comme le faisaient les rapports précédents. Le message au porteur doit les retirer (D-155 point 6).
