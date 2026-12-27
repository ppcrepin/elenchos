<!-- Avis de la direction artistique (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La capture 1 avec les nouveaux mots : l'avis de la direction artistique

## En bref

- **Verdict : bonne pour partir.** Aucun réglage à faire, ni dans `jeu/outils/captures-app-store.ts`, ni dans `jeu/outils/legendes-app-store.ts`.
- La coupe de la légende après « vraie » est la seule possible sur deux lignes, et elle est équilibrée.
- L'étiquette plus courte améliore la carte.
- Je n'ai vu aucun rognage, aucun décalage ni aucun défaut nouveau.
- Le mot seul « coûtent. » est toujours là. Il vient de l'application, pas de cette série, et je l'avais déjà relevé le 26 décembre.

## 1. La légende

**La coupe : « Chaque jour, une vraie / proposition politique. »**

- Elle sépare « vraie » de « proposition ». L'ancienne séparait de la même façon « vrai » de « texte ». Ce n'est pas un recul.
- Les deux autres coupes ne tiennent pas dans la largeur de la légende (environ 1098 px) :
  - couper après « jour, » donnerait une seconde ligne d'environ 1360 px ;
  - couper après « une » donnerait environ 1180 px, et laisserait un article seul en fin de ligne.
- Passer à trois lignes ferait descendre la légende vers l'écran et casserait l'alignement avec les trois autres images. Je l'écarte.

**L'équilibre.**

- La première ligne fait environ 960 px, la seconde environ 940 px. Elles sont presque égales, donc le bloc est net et centré.
- Le bloc est plus large qu'avant (environ 800 et 815 px). Il reste moins large que la première ligne de la capture 3 (« À 18h, le cercle découvre », environ 1030 px). La série garde donc la même échelle.
- Il reste environ 165 px de marge de chaque côté. Rien ne touche le bord.
- La ligne forte commence à la même hauteur que sur les trois autres images. La petite ligne « Tu donnes ton avis. » n'a pas bougé, et l'écran commence au même endroit.
- Il n'y a ni veuve ni rognage. Les jambages de la première ligne (« q », « j ») ne touchent pas la seconde.

## 2. L'étiquette

- « UNE VRAIE PROPOSITION · AUTEUR MASQUÉ » tient sur une ligne, alignée à gauche avec le titre et le résumé.
- Elle s'arrête vers 60 % de la largeur de la carte. Le blanc à droite ne se lit pas comme un trou, parce que tout le texte de la carte est aligné à gauche.
- C'est mieux qu'avant, puisque l'ancienne étiquette finissait près du bord droit de la carte. La nouvelle laisse le titre en gras dominer.
- Elle a la même forme que l'étiquette de la capture 4 (« LES TITRES DE LA SEMAINE · FAMILLE »), courte et alignée à gauche.
- La carte garde sa place et sa hauteur, et rien dessous n'a bougé (image avant-après côte à côte).

## 3. La série

- Les quatre légendes gardent le même gabarit : même hauteur de départ, même corps, mêmes marges, écran à la même place.
- Le fil du temps tient toujours : « Chaque jour », « Le lendemain », « À 18h », « Le dimanche ».
- Le titre « Parkings gratuits dans les hôpitaux publics » est toujours aux trois places (captures 1, 2 et 3), avec les mêmes mots.
- « Une vraie proposition » se lit deux fois sur l'image, dans la légende et dans l'étiquette. L'ancienne version répétait déjà « un vrai texte de l'Assemblée », et la répétition relie la légende à la carte. Je la garde.
- La retouche demandée le 26 décembre sur la capture 2 est faite : la légende se coupe bien « Qui, dans ton cercle, / a pensé ça ? ».
- Mon avis du 26 décembre tient pour le reste :
  - la coupe du titre (« dans » en fin de ligne) est acceptée ;
  - la frise qui montre « Deviner » déjà fait est à tester, pas à corriger.

## 4. Défauts visibles

- **Aucun défaut nouveau.**
- **Un défaut ancien, hors de cette série :** « coûtent. » seul sur sa ligne dans le résumé. La retouche que j'avais proposée pour l'application le 26 décembre (`text-wrap: pretty` sur la règle `.lines`) reste valable. Ce n'est pas une condition de l'envoi.

## Décisions antérieures touchées

Aucune. Les mots sont ceux de D-180 (point 2 pour l'étiquette), et cet avis est la relecture demandée par D-180 point 5.

## Limites

- **Les mesures sont faites à l'œil**, sur des images affichées à 1188 px de large au lieu de 1290, à environ 5 % près. Les largeurs des coupes écartées sont des estimations. L'écart avec la largeur disponible est assez grand pour que la conclusion tienne.
- **Les noms de fichiers du brief n'existent pas pour les captures 2 à 4.** J'ai regardé `2-deviner.png`, `3-revelation-18h.png` et `4-titres-du-dimanche.png`, dans `docs/etape-6/sortie/captures/`.
- **Je n'ai pas relu les sources en entier** dans le temps donné. J'ai lu ma définition, le rapport de Front-end, mon avis du 26 décembre, le début de D-180 et la feuille de style des légendes. Je n'ai pas relu `docs/projet.md`, `docs/produit.md` ni `docs/vision.md`.
- **Je n'ai pas vérifié les points 5 et 6 de D-180 mot pour mot** : leurs lignes sont trop longues pour l'outil de recherche. Je me fie au brief et au rapport de Front-end.
- **Le rendu vient de Chromium**, pas de l'App Store. Je n'ai pas vu la capture à la taille des résultats de recherche (environ 120 points de large, de mémoire). À cette taille, la légende, plus large qu'avant, devrait rester lisible. C'est une hypothèse.
- **« politique » est maintenant le mot le plus gros de la première image.** C'est le choix de D-180 et je ne le discute pas. La question « Est-ce un jeu politique ? » du test à cinq personnes déjà proposé en devient plus utile. À poser sur cette image, avec « Que fait cette application ? ».
- **Hors de mon domaine, signalé par Front-end :** sur la branche de travail, la fiche et `legendes-app-store.ts` ne portent pas encore la même ligne forte. L'outil du dépôt refusera de composer tant que la branche d'essai n'est pas fusionnée. La série se refera alors depuis le dépôt, et l'image devra être identique à celle que j'ai vue (empreinte `d106269b3fe24b6d`).
- **Cet avis n'est relu ni par Cohérence ni par le Vérificateur.**

Images regardées :
- `(scratchpad) frontend-captures-d180/captures/1-question-du-jour.png`
- `docs/etape-6/sortie/captures/1-question-du-jour.png`
- `(scratchpad) frontend-captures-d180/comparaison/capture-1-avant-apres-reduite.png`
- `(scratchpad) frontend-captures-d180/comparaison/capture-1-legende-avant-apres.png`
- `(scratchpad) frontend-captures-d180/comparaison/capture-1-etiquette-avant-apres.png`
- `docs/etape-6/sortie/captures/2-deviner.png`
- `docs/etape-6/sortie/captures/3-revelation-18h.png`
- `docs/etape-6/sortie/captures/4-titres-du-dimanche.png`
