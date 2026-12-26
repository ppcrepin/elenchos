<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : les suites de D-159, le rapport de Contenu

## En bref
- `construire.py` et `planifier.py` jugent maintenant un texte sur toutes les fenêtres qui contiennent son jour. L'essai demandé est bien refusé. Les fichiers produits dans le dépôt ne changent pas.
- Un texte de réserve qui devient texte du jour est jugé comme une entrée. L'échange où rien ne bouge est construit, dans sa forme restreinte.
- Avec le serveur actuel, laisser le jour 32 vide ne débloque rien : ni dans le lot, ni avec un texte sauté.
- Le premier mot du titre vieillit plus que la phrase : au plus bas, un adopté sur six. D-162 point 3 le renvoie donc à Game design.
- Mes outils peuvent lire `entrees.json`. Cela coûte 1 à 1,5 jour, et trois écarts de lecture restent à trancher.
- La vague 18 est prête dans le scratchpad. La fiche n'est pas entrée.
- Commit `c78112ad`, git add fichier par fichier, rien de poussé. Je n'ai touché ni `docs/decisions.md` ni `docs/produit.md`.

## 1. Toutes les fenêtres du jour (point 1)
- **La règle dans les outils.** Un texte qui porte la phrase est jugé sur chaque fenêtre de 28 jours qui contient son jour. Cela inclut les fenêtres qui finissent après le dernier jour écrit, comptées sur les seuls jours écrits. Quand une fenêtre dépasse, la ligne de contrôle l'écrit : « jours écrits jusqu'au n ».
- **L'essai sur une copie.** Le lot va jusqu'au jour 29, avec une suppression rejetée qui porte la phrase au jour 30.
  - La fenêtre 3-30 reste dans les bornes avec elle : 5 adoptés sur 15.
  - La fenêtre 4-31, comptée jusqu'au jour 30, passe à 4 sur 14 avec elle (4 sur 13 sans elle) : **refusée**.
  - L'ancienne version la laissait passer. En témoin, la même suppression adoptée entre, et elle est inscrite au registre.
- **Le dépôt.** Les fichiers produits (`lot-test.json`, `fiches.md`, `controles.md`) et le registre `phrase-fixe.json` sont identiques : 33 textes, 0 bloquant, 43 à confirmer. `npm run controle` : OK.
- **`planifier.py`.** Sur le lot actuel, l'ancienne et la nouvelle version donnent la même table. Avec T46, la table est la même qu'avant D-159. T46 à la place de la case Q : toujours aucun ordre trouvé.
- **À savoir.** La table du dépôt date d'avant le portage de D-155. Elle diffère de celle que l'outil calcule aujourd'hui à partir du jour 32. Elle sera refaite à l'entrée de T46, comme d'habitude.

## 2. Un texte de réserve qui devient texte du jour (point 2)
- Les textes de réserve qui portent la phrase ne sont jamais inscrits au registre. Promu, un tel texte est donc jugé comme un texte neuf. Vérifié sur une copie.
- Si le registre portait un jour une ligne « réserve », le texte promu serait jugé, et non signalé comme « déplacé ». Vérifié dans les deux sens : rejeté, il est refusé ; adopté, il entre avec `--entree`.
- Un texte du jour inscrit qui passe en réserve compte désormais comme un **retrait** : il bloque et revient à Game design. Avant, l'outil le signalait comme « déplacé ».

## 3. L'échange où rien ne bouge (point 3)
- **Construit : la forme restreinte** que D-159 permet.
  - Il s'agit de deux textes du jour inscrits, identiques sur tout ce que les outils comptent : premier mot du titre, objet, phrase, issue, rejet de procédure, tension, sens, commission.
  - Leur échange passe. Une ligne « échange » apparaît dans les contrôles à confirmer : c'est la ligne à signaler à Game design. Le registre suit.
  - Les autres bloquants restent. Deux textes différents restent « déplacés ».
- **Non construit : la comparaison de tous les comptes, fenêtre par fenêtre.** Il faudrait donner à l'outil le lot d'avant, et le registre ne garde que les textes qui portent la phrase. Ce n'est pas simple.

## 4. Le jour 32 vide, essayé au serveur (point 4 et ajout 3)
Les essais sont faits sur une copie : T46 au jour 31, puis des textes clonés, avec des titres neutres.
- **Le lot ne peut pas sauter le rang 32.** Un texte au rang 33 ou 35 sans rang 32 donne « rang non contigu » (contrôle C3, bloquant).
- **Le serveur compte les textes dans l'ordre, pas par date.** Un texte au jour 33 ou au jour 35 est jugé comme le 32e, sur la même fenêtre. Le verdict est donc le même qu'au rang 32 : une seule des sortes de texte essayées passe.
- **La forme de Back-end.**
  - Un lot qui finit au jour 31 : aucun constat sur les formes. Il ne reste que les deux clés attendues de T46.
  - Un texte au rang 32, qui sera sauté, puis un texte au rang 33 : le verdict ne dépend pas de l'horloge quand le premier jour est donné. Le code le dit, et le contrôle des formes ne lit pas le calendrier.
  - Le texte sauté est donc jugé comme un texte servi. Au rang 32, une seule des quatre sortes essayées passe. Avec elle au rang 32, au rang 33, trois sortes passent sur quatre.
- **Non fait : l'import en base.** Il faudrait démarrer PostgreSQL, qui est arrêté ici. Ce serait un processus détaché, que le brief interdit. Le cas « jour ouvert sans texte, sauté » est déjà couvert par `jeu/tests/socle/textes.test.ts`. Back-end a proposé d'écrire l'essai sur le lot inventé.
- **Un effet de bord, que Back-end a aussi vu.** Un texte jamais servi compte quand même dans les fenêtres. Il ne faut pas s'en servir pour remplir une case.
- **Sous D-162**, d'après mon seul calcul : au rang 32, 11 sortes de texte sur 22 entreraient, contre une seule aujourd'hui.

Le détail est dans `ETAT.md` (26 décembre, suite 7, sections 4 et 5).

## 5. Le vieillissement du titre et de l'objet (point 6, bloquant avant toute mise en ligne)
Fenêtres qui finissent aux jours 31 à 57, comptées sur les jours écrits, sans texte nouveau, comme le fait le serveur. Les chiffres sont les mêmes avec T46.
- **Titre « Supprimer ».**
  - 23 fenêtres comptent au moins trois textes ; 18 sont hors des bornes.
  - Au plus bas : **1 adopté sur 6** (fenêtres 16-43 et 17-44).
  - Un adopté contre trois rejetés ou pire, avec au moins quatre textes : 12 fenêtres.
  - C'est plus bas que le point accepté pour la phrase (1 sur 5) : **retour à Game design**.
- **Objet « amendement ».**
  - 25 fenêtres ; 16 hors des bornes.
  - Avec au moins quatre textes, le plus bas est 1 sur 5 : c'est la limite acceptée, pas en dessous.
  - À trois textes, 0 sur 3 (fenêtres 27-54 et 28-55). À juger avec le titre.
- **Objets « résolution » et « article ».** Aucune fenêtre hors des bornes.

## 6. Le registre `entrees.json` (ajout 1)
- **Mes outils peuvent le lire au lieu de `source/phrase-fixe.json`.** Ils y trouveront tout ce dont ils ont besoin : l'identifiant, le rang, et la clé de formes, qui remplace l'issue gardée aujourd'hui.
- **La clé** se calcule en Python comme l'empreinte déjà partagée avec le serveur, à condition que Back-end fixe exactement la chaîne hachée.
- **Ce que cela coûte**, 1 à 1,5 jour, comme Back-end l'a compté :
  - lire le registre et sa clé : une demi-journée ;
  - juger les trois formes à l'entrée, dans les deux outils : une demi-journée ;
  - les cas communs et les essais : une demi-journée.
- **Ensuite.** `--entree` disparaît, car c'est l'outil du serveur qui inscrit. `phrase-fixe.json` reste la seule mémoire des entrées jusqu'à la mise en ligne de la nouvelle version du serveur. Il disparaîtra après un essai de concordance : le serveur devra retrouver exactement ses 14 lignes.
- **Trois écarts de lecture à trancher**, avec Game design :
  - un texte entré qui a été déplacé, ou dont l'issue a changé : Back-end le rejuge, mes outils le bloquent pour Game design ;
  - un texte déjà ouvert : Back-end ne le juge jamais, mes outils ne savent pas ce qui est ouvert ;
  - le socle : Back-end le tire de la version en ligne. Mes 14 lignes en font partie, aux mêmes rangs.

## 7. La phrase fixe, reconnue par une chaîne exacte (ajout 2)
- **La chaîne** : `Cet amendement supprimerait tout l'article qui prévoit ces mesures.`
  - 67 caractères ;
  - apostrophe droite U+0027 ;
  - « é » d'un seul caractère, U+00E9 ;
  - point final.
- **Comment mes outils la reconnaissent.** La ligne doit être égale à la chaîne, et non simplement la contenir. Un rejet de procédure n'est pas compté. Il faut dire à Back-end de comparer la ligne entière.
- **Sur le lot**, 14 textes la portent, tous en ligne 3 : ce sont exactement les 14 du registre. Aucune autre ligne ne la contient.
- **Elle n'en dit pas trop.** Elle ne donne ni sujet ni issue. Elle dit seulement qu'un amendement supprime un article entier, ce que le joueur lit déjà.

## 8. La vague 18 : les paquets et les consignes (point 5)
Les dossiers ci-dessous sont dans `(scratchpad) `. Les briefs sont prêts à coller. Chaque vérification se lance dans son propre agent, avec le modèle de relecture de D-071 passé en paramètre. Les cinq peuvent tourner en parallèle.

| Vérification | Paquet | Brief à donner | Ce que le vérificateur écrit |
|---|---|---|---|
| Fidélité | `(scratchpad) contenu-v18-paquets/fidelite/a-verifier.md` (neuf points ; les points 7 et 8 bloquent l'entrée) et `fiche-en-attente.md` | `(scratchpad) contenu-v18-brief-fidelite.md` | `contenu-v18-paquets/fidelite/verif-fidelite-vague-18.md` |
| Annotation, paquet A (le texte seul) | `(scratchpad) contenu-v18-paquets/annotation/paquet-textes.md` | `(scratchpad) contenu-v18-brief-A.md` | `annotation/reponses-a.json`, `doutes-a.md` |
| Annotation, paquet B (les quatre raisons), par un autre agent que A | `(scratchpad) contenu-v18-paquets/annotation/paquet-raisons.md` | `(scratchpad) contenu-v18-brief-B.md` | `annotation/reponses-b.json`, `doutes-b.md` |
| Relevé du vote | `(scratchpad) contenu-v18-paquets/releve/feuille-votes.md` | `(scratchpad) contenu-v18-brief-releve.md` | `releve/reponses.json`, `sources.md` |
| Recoupement avec les essais (résultat n° 17) | `(scratchpad) contenu-v18-paquets/recoupement/liste.md` | `(scratchpad) contenu-v18-brief-recoupement.md` | `recoupement/resultat-17.md` |

- **Les règles communes aux briefs** : le vérificateur ne lit que son paquet ; il ne voit ni les clés, ni la fiche, ni `ETAT.md` (sauf pour la fidélité, qui lit la fiche) ; il n'écrit que ses fichiers ; il ne commite rien.
- **Les clés** sont à part : `(scratchpad) contenu-v18-cles/`.
- **Pour vous seul** : les commandes de comparaison et leur lecture sont dans `(scratchpad) contenu-v18-comparaison.md`. Je les ai essayées avec des réponses égales aux clés : 5 éléments et 1 élément comparés, 0 écart.
- **La fiche** `source/en-attente/T46-<scrutin>.json` : j'ai seulement mis à jour sa note « Attente » (D-159 point 1). Son empreinte ne change pas.

## Fichiers commités
- `jeu/textes/a-ne-pas-ouvrir/outils/construire.py`
- `jeu/textes/a-ne-pas-ouvrir/outils/planifier.py`
- `jeu/textes/a-ne-pas-ouvrir/source/en-attente/T46-<scrutin>.json`
- `jeu/textes/a-ne-pas-ouvrir/ETAT.md` (26 décembre, suite 7 : tous les chiffres et cas d'essai)

## Décisions antérieures touchées
- **D-159 points 2 et 3** : appliqués. Le point 3 l'est dans sa forme restreinte.
- **D-155 point 1** : un texte du jour qui passe en réserve devient un retrait, comme le veut la lecture de D-159 point 2.
- **D-159 point 4 et D-162 point 3** : l'essai du jour vide est fait, sauf l'import en base. La mesure du vieillissement est faite et renvoie le titre à Game design.
- **D-162 point 2 et D-073 point 9** : le registre du serveur est lisible par mes outils. Trois écarts avec D-155 point 1 restent à trancher.
- Aucune décision n'est modifiée.

## Limites
- L'import en base du texte sauté n'a pas été lancé : il faut une base démarrée, et le brief interdit les processus détachés.
- L'échange où rien ne bouge n'est construit que dans sa forme restreinte.
- Le calcul « 11 sortes sur 22 sous D-162 » est le mien. Le code de Back-end peut différer sur l'ordre ou les fenêtres : les cas communs le diront.
- Pour l'essai du point 1, j'ai retiré T45 d'une copie. Le vrai lot n'a pas ce cas.
- La mesure du vieillissement suppose qu'aucun texte ne s'ajoute après le jour 31.
- La liste de fidélité est écrite par l'auteur de la fiche, qui partage donc ses angles morts. Les vérificateurs reçoivent mes copies de l'open data ; ils peuvent les télécharger à nouveau.
- J'ai dépassé les 30 minutes visées.
