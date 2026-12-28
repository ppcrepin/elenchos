<!-- Cohérence, H7 dans le texte unique, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# H7 dans le texte unique : la relecture de Cohérence

**Verdict en une ligne : ce n'est pas une simple correction de fidélité, car l'ancienne règle décrit une application qui existe encore (la version 25 installée) ; la puce du journal dit juste mais présente comme réglé un choix qui ne l'est pas ; et la phrase de l'avenant devient fausse avec la correction de l'écran vide.**

Textes relus :
- `docs/etape-6/rapports/depart-en-journee-interface-du-moteur.md`
- `docs/etape-6/rapports/depart-en-journee-critere-texte-unique-avenant.md`
- `docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md`, article 3
- `docs/decisions.md`, D-187 point 9, puce « L'interface dans le moteur, lue par Front-end » (début seulement, voir Limites)

## 1. Correction de fidélité, ou un sens de plus ?

**Un sens de plus. Le retrait des ouvertures impossibles n'est pas le bon précédent.**

- **Le précédent** retirait des ouvertures que personne ne peut envoyer. C'était fidèle sans réserve.
- **Ici, l'ancienne règle n'est pas impossible.** « Le même cercle peut repartir une fois » décrit le code de `main`, donc la version 25 installée et toute page Chrome non rechargée. Ces applications existeront encore le jour où C sera en ligne. D-187 point 9 comptait même sur elles : « les applications déjà installées en profitent ».
- **La correction de Front-end remplace donc un chemin réel par un autre.** Avec elle, le moteur joue la version corrigée (le cercle freiné, l'écran vide, la relance cinq secondes plus tard, à 18h00:06 ou 18h00:12). Il ne joue plus la version d'avant. Front-end l'écrit : « Il ne joue pas l'application d'avant la correction. »
- **Une prémisse de l'article 3 tombe.** Le texte unique dit : « Un seul chemin d'interface est joué : l'application installée, la version corrigée et Chrome envoient alors les mêmes demandes. » C'est faux dans H7, et aussi après « Valider » selon Front-end. La ligne de la table « Trois versions de l'interface, un seul chemin : Neutre » est donc inexacte.

**Deux options, la recommandée en premier.**

1. **Jouer H7 dans les deux versions (Recommandé).** La version de l'application devient une part de l'horaire, comme le cercle K : Marie sait quelle application elle a. Rien n'est retiré. Sens à inscrire : « Durcit : H7 et H7 bis joués avec l'interface corrigée et avec celle d'avant ». Le coût double pour H7 seulement.
2. **Jouer la seule version corrigée.** Sens à inscrire : « Allège (retire le renvoi immédiat de la version d'avant, encore installée) et durcit (ajoute la relance de la version corrigée) ». Ce serait un cinquième allègement, à nommer dans les Limites et dans la ligne au porteur. Il ne se défend que si C ne part jamais vers des applications non corrigées, ce que personne ne garantit.

Dans les deux cas : la puce « Dans H7… » de l'article 3 est réécrite, la ligne « un seul chemin » de la table est corrigée, et l'avenant le dit avant le premier chiffre. Les articles 4, 5, 6 et 13 ne bougent pas.

**Une précaution.** Front-end n'a pas relu `main` cette fois (« Ce que j'en dis vient de mes rapports antérieurs »). Si l'option 1 est retenue, la règle de la version d'avant doit être relue dans le code avant d'être jouée.

## 2. La puce du journal dit-elle juste ?

**Oui sur les faits, pour la partie que j'ai pu lire. Trois retouches.**

- **« Cinq règles sur six sont justes »** : exact, mais l'une l'est « avec une réserve ». Front-end écrit : « quatre points sont justes, un est faux, un est juste avec une réserve ». La réserve porte sur les cinq secondes de la relance, qui sont un choix de l'horaire. Un aller-retour d'onglet, plus court, n'est pas joué. Correction : « quatre justes, une juste avec réserve, une fausse ».
- **« Correction du modèle, pas de C : le moteur note le refus de H7 avant la relecture »** : exact comme proposition de Front-end. Mais la puce la présente comme réglée. Or elle choisit de ne plus jouer la version d'avant (partie 1). Correction : ajouter « ce qui retire du modèle l'application d'avant la correction, encore installée ; à trancher avant le chiffre ».
- **Il manque « lu, non joué ».** Front-end : « Lecture seule. Je n'ai rien joué. » Trois de ses constats sont « déduits du code, pas observés », dont l'écran vide dans H7. Le journal doit le porter, comme pour ses rapports précédents.

Le reste de ce que j'ai lu est fidèle : l'origine de l'erreur, l'ouverture que l'interface corrigée n'envoie pas, la phrase « les mêmes demandes » qui ne tient pas partout.

## 3. La phrase de l'avenant reste-t-elle vraie ?

**Non, pas avec la correction.**

- **La phrase :** « Un premier refus ne laisse pas l'écran vide ; il en faut deux de suite pour le même cercle, présenté entre les deux. Aucun complément au porteur n'est dû. »
- **Avec la correction, un seul refus suffit.** Front-end, point 4 : le refus de K freine le cercle ; « si la relecture présente encore K, l'écran redessiné après le refus montre l'écran vide ». Il ajoute : « La clé de la veille ne donne aucune chance de plus. »
- **La phrase reste vraie pour la version d'avant**, où K repart une fois.
- **Correction proposée :** « Avec l'interface d'avant la correction, il faut deux refus de suite pour le même cercle. Avec l'interface corrigée, un seul suffit si la relecture présente encore ce cercle ; un aller-retour d'onglet débloque alors. »

**« Aucun complément au porteur n'est dû » perd son appui.** L'avenant prévoit de rouvrir la question si Back-end contredit Front-end. Ici Front-end se corrige lui-même : l'esprit de la clause s'applique. Deux faits pour en juger :
- **Ce que le porteur a lu reste vrai.** Le message disait qu'avec la correction, aller sur Le Cercle puis revenir débloque, et que « l'écran, lui, ne dit toujours rien ».
- **Ce qu'il n'a pas lu :** avec la correction, l'écran vide peut venir d'un seul refus après « Continuer », sans trois cercles. Il faut, d'après mon raisonnement, qu'une réponse s'enregistre entre le refus et la relecture. La fréquence est inconnue, et la rareté ne se plaide pas.

Je ne tranche pas : le Vérificateur dit si le complément part. Ma demande d'un essai de ce chemin reste ouverte, et Front-end la reprend lui-même (« H7 avec la relecture qui présente encore K »).

## Contradictions avec D-187 et D-065 point 1

Aucune. D-065 point 1 n'est pas en jeu : il s'agit de ce que le modèle joue, pas de ce que C montre. Front-end a raison : aucune décision du porteur n'est modifiée.

## Limites

- **Je n'ai lu que le début de la puce du journal**, jusqu'à « les cinq secondes de la relance ». La ligne est trop longue pour mon outil. Ma réponse à la question 2 ne couvre pas sa fin.
- Je n'ai pas lu le code, ni le rapport `depart-en-journee-renvoi-et-continuer.md`, ni le moteur d'horaires.
- Je ne connais toujours pas la réponse du porteur sur la correction de l'écran vide (D-188). Si elle n'est pas retenue, la version d'avant pèse encore plus.
- « Une réponse enregistrée entre le refus et la relecture » est mon raisonnement sur les textes, pas un essai.
- Le coût de l'option 1 n'est pas chiffré.
- À observer avec de vraies personnes : combien touchent « Continuer » juste après 18h, et sur quelle version de l'application.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
