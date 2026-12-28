<!-- Vérificateur, le calcul du critère prêt pour le premier chiffre ?, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le calcul du critère : prêt pour le premier chiffre ? Le Vérificateur

**VERDICT : prêt sauf quatre choses, toutes à faire ou à écrire avant le premier chiffre de C. (1) Les deux contrôles passent d'abord par le vrai lanceur, sur les 150 familles : D-187 sans délai à zéro, et V3. (2) La somme refuse tout rejeu incomplet. (3) Le chemin « une réponse enregistrée entre un refus et sa relecture » est inscrit maintenant comme complément bloquant, joué après le premier chiffre. (4) La pause est nommée comme limite.**

## 1. Ce que j'avais demandé : fait, à trois restes près

| Demande | État |
|---|---|
| Test d'égalité sur le moteur, tous les horaires | Fait : 356 802 journées, zéro partout |
| Ancrage du moteur avec réponse en vol | Fait : quatre journées par les vraies routes, identiques réponse par réponse |
| Cas fixe de Cohérence, lectures comprises | Fait |
| D-187 sans délai à zéro (article 11) | **Fait sur trois familles faites à la main seulement.** Pas sur les 150 (« environ une minute ») |
| V1, V2, V3 dans le modèle à heures | Fait sur trois familles. V3 est prise, et manquée par « vue finale seule » |
| Deux versions de l'interface, relance à 2 s | Construit. Voir la partie 2 : sur la version corrigée, cela ne tourne sans doute jamais |
| Deux essais dans un navigateur | Faits, dans Chromium |
| Les trois conditions du code | Écrites dans le moteur |
| Le double refus existe sans C | Confirmé sur les fonctions du serveur. C'est une panne, pas une collision du pic. Ma borne ne joue pas. |
| 5 258 et 11 475 contre 5 249 et 11 362 | Expliqué : les couples en trop étaient ceux des écarts d'avant la piste |

**Trois restes.**
- **Le contrôle « D-187 sans délai à zéro » sur les 150 familles.** Il coûte une minute. Il passe avant C.
- **La réouverture tombée après 18h00:21 en fin a.** Je n'en trouve pas trace dans ce rapport. Elle doit être inscrite à l'avenant avant le chiffre, comme les autres choix de Back-end.
- **La perte remesurée** (C, D-187 sans délai, code d'avant, mêmes mondes). Elle n'est pas faite. Elle ne conditionne pas le chiffre. Elle conditionne toute question au porteur.

## 2. Les deux limites

### a. Les secondes rondes : à inscrire comme complément bloquant, pas comme simple limite

**Pourquoi ce n'est pas une limite ordinaire.**
- Back-end écrit : dans le modèle, la relecture d'un refus ne présente jamais le cercle refusé.
- Sur la version corrigée, tout Aujourd'hui plus récent lève le frein (Front-end).
- **Ma déduction, à confirmer par Back-end d'une ligne** : sur la version corrigée, le modèle ne joue donc jamais l'écran vide, ni la relance à deux secondes, ni celle à cinq.
- L'avenant classe la relance courte « Durcit ». Si elle ne tourne pas, cette ligne promet ce que le rejeu ne fait pas.
- Ce chemin n'est pas douteux : il est joué par les vraies routes, et c'est celui du cas trouvé ce matin.

**Pourquoi ne pas retarder le premier chiffre pour autant.**
- Le jouer demande un sixième cas par proche, donc un modèle plus gros à revalider.
- Si le premier chiffre arrête déjà C, ce travail est inutile.

**Ce que je demande : l'écrire maintenant, le jouer ensuite.** Texte pour l'avenant, avant tout chiffre :

« Complément au critère, écrit avant le premier chiffre et joué après lui. Le modèle reçoit un sixième cas : une réponse fermée avant 18h, enregistrée entre une ouverture refusée et sa relecture. Tout le reste est inchangé : les articles 2 à 9, les deux versions, les deux relances. Le complément ne peut qu'ajouter des cas. Ses chiffres bloquent comme le chiffre 1 et les deux comptes de l'article 9. "C reste, par délégation" ne s'écrit qu'après lui. Si le premier chiffre arrête déjà C, il n'est pas joué. »

- Ce n'est pas une version de plus : c'est écrit avant le chiffre, et cela ne peut que durcir.
- **Avant le chiffre aussi** : Back-end donne le nombre d'écrans vides joués par version dans le rejeu prévu. Ce n'est pas un chiffre du critère. S'il vaut zéro pour la version corrigée, l'avenant le dit en clair.

### b. Aucun membre en pause : une limite à nommer

- La pause n'a pas de lien avec les premières secondes après 18h.
- Elle donnerait à Marie un savoir d'avance sur un proche. Mais un membre en pause peut encore répondre : le test de la marque le joue (« en pause avec une réponse en vol »). Ce savoir est donc un « presque sûr », que le critère ne compte pas, par construction.
- Elle joue de la même façon sous C et sous la référence.
- Phrase pour les Limites du texte unique :

« Le modèle n'a pas de membre en pause. Marie peut tenir pour presque sûr qu'un proche en pause n'a pas répondu ; le critère ne compte que le sûr. Un zéro ne dit rien des cercles qui ont un membre en pause. »

- Le rapport dit ne pas pouvoir dire si un membre en pause est proposé comme visage. Back-end l'avait dit plus tôt d'après le code : oui (rapport sur le refus et la piste). La phrase ci-dessus tient dans les deux cas.

## 3. V1, V2 et V3 sur les 150 familles : V3 seulement

- **V1 et V2 : les trois familles faites à la main suffisent.** Leur rôle est de montrer que le détecteur détecte. Il détecte. V2 manquée sur une famille sur trois est dit, et ce n'est pas un défaut.
- **V3 : oui, sur les 150, par le vrai lanceur, avant C.** C'est la plus rapide, deux commandes. Deux raisons :
  - **Elle sert de témoin au lanceur.** Il n'a été essayé que sur deux morceaux légers. Un morceau tué par la limite de temps donnerait un fichier manquant, donc un faux zéro pour C. V3 doit sortir non nulle par ce même chemin.
  - **« Vue finale seule » doit donner zéro sur les 150.** Sinon V3 est mal construite (article 12), et mieux vaut le savoir avant C.
- Gain : une quinzaine de minutes au lieu de soixante-dix.

**La somme doit refuser un rejeu incomplet.** Avant de lancer C, Back-end écrit le nombre de journées attendu. `--somme` échoue s'il manque un des vingt morceaux, ou si le compte diffère. Les durées viennent d'un substitut (V1), et C a des refus en plus : un dépassement est possible.

**Ordre imposé :** D-187 sans délai sur les 150, puis V3 sur les 150, puis C. Jamais C d'abord.

## 4. Les choix de Back-end suivent-ils le texte unique ?

- **H6, deux mondes dans un groupe : oui** (article 1, et la table des précisions). Back-end a corrigé son premier jet dans le bon sens.
- **La nouveauté jugée contre la référence de la même famille, tous horaires : oui.** C'est ma précision de l'article 5, mot pour mot : l'horaire n'est pas borné de ce côté.
- **Le groupe comprend la version, la relance, le cercle K et la fin : oui** (articles 3 et 4, et l'avenant).
- **Le chiffre 2 contre D-187 sans délai : oui, à un mot près.** L'article 8 ajoute « les réponses en vol tenues pour enregistrées ». Le rapport ne le dit pas. Une ligne de confirmation suffit, puisque ce chiffre est pour mémoire.
- **Du côté sévère, et juste** : les secondes notées à l'écran ; le contenu d'une manche ouverte sans être présentée.

## Ce qui est correct, à ne pas retoucher

- Aucun chiffre de C, « pas même sur de petits mondes ». C'est la discipline demandée.
- Chaque règle du calcul vérifiée à la main sur un rejeu construit sans le moteur.
- Les deux essais du navigateur, qui confirment les déductions de Front-end.
- L'exemple de l'article 12, qui sort exactement.
- Les limites, dites franchement.

## Décisions antérieures touchées

- **Texte unique et son avenant** : un complément bloquant et une limite à inscrire, plus la réouverture en fin a à confirmer. Les articles 4, 5, 6 et 13 sont inchangés.
- **Article 13** : « C reste, par délégation » attend le complément.
- **Ma borne sur C** : non déclenchée.

## Limites

- **Lu** : le rapport de Back-end, en huit minutes. La puce du journal est trop longue pour mon outil : je ne l'ai pas lue.
- **Pas lus** : `critere.ts`, le moteur, l'avenant dans son dernier état.
- **« La version corrigée ne joue jamais l'écran vide dans le modèle »** est ma déduction de deux phrases, l'une de Back-end, l'autre de Front-end. Le compte demandé en partie 2 la confirme ou la réfute.
- **Le complément n'est pas chiffré en coût**, et son sixième cas reste à définir précisément par Back-end et Game design, avant le chiffre.
- **Les essais du navigateur sont dans Chromium seulement.** Rien dans WebKit ni sur un iPhone.
- **Le modèle n'a ni curseurs, ni pause, ni réponse enregistrée hors des secondes rondes.** Un zéro vaudra pour ce qui est joué, sur des mondes inventés.
- **Second regard, pas regard indépendant.**
- Deux points pratiques relevés par Back-end, pour l'orchestrateur : un fichier égaré à la racine (`/backend-d187-socle.txt`) à supprimer, et la suite avec base à 492 s, proche de la limite.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu : docs/etape-6/rapports/depart-en-journee-critere-pret.md
