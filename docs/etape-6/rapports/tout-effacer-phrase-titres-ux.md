<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# « Tout effacer ? », la phrase des titres : l'avis d'UX

## La phrase, mot pour mot

> Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore.

Elle est suivie de la phrase déjà fixée par D-117 point 1 g : « Un Pas de Côté, lui, est effacé. »

Le texte entier de la confirmation devient :

> Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. Un Pas de Côté, lui, est effacé.

Les lignes des copies de secours et d'Apple ne changent pas. La variante sans cercle (D-117 point 4 b) ne change pas non plus.

## Pourquoi cette forme

- **On lit cercle par cercle.** Prenons Hugo : il est dans Famille, où Marie reste, et dans Bureau, où il est seul. Avec la phrase de Cohérence, « y » renvoie à « tes cercles ». Hugo peut alors lire : « tant que quelqu’un est encore dans mes cercles ». Marie y est, donc il croit que ses titres de Bureau restent. C'est faux. « Dans chaque cercle » en tête de phrase ferme cette lecture. Le « y » de la fin renvoie alors à un seul cercle.
- **La phrase sort naturellement de celle d'avant.** « Ton visage disparaît de tes cercles » est suivi de « Dans chaque cercle, … ». Il n'y a rien à relire.
- **Les mots de Juridique restent tels quels.** « tant que quelqu’un y est encore » est la demi-phrase de la page des données. L'écran et la page disent donc la même chose, comme Cohérence le demande. Le « tant que » donne aussi la cause de la fin, que Juridique tient à faire figurer.
- **Le dernier membre lit une phrase vraie.** Seul dans Bureau, Hugo comprend que personne n'y reste. Ses titres ne restent donc pas.
- **Une seule phrase pour tout le monde.** Un joueur qui n'a qu'un cercle lit « Dans chaque cercle ». C'est un peu large, mais l'écran dit déjà « tes cercles » à tout le monde. Une variante selon le nombre de cercles ajouterait une clé et un test, sans réel gain.

**Deux formes écartées :**
- La phrase de Cohérence, « Tes titres passés y restent, sous « un ancien membre », tant que quelqu’un y est encore. » C'est la plus courte avec la condition, mais elle a l'ambiguïté du pluriel décrite plus haut.
- « … dans chaque cercle où quelqu’un reste. » Elle est plus courte, mais elle perd le « tant que ». Elle décrit l'état du moment et laisse croire que les titres restent pour toujours. Elle s'écarte aussi des mots de la page.

## L'allongement, en signes

Les espaces sont comptées, et chaque guillemet français compte avec son espace insécable.

| Version | Phrase des titres | Texte entier (paragraphe + Pas de Côté) |
|---|---|---|
| Code actuel | 60 | 190, plus la ligne à part « Si tu as un Pas de Côté, il est effacé. » (39) |
| D-117 point 1 g | 55 | 219 |
| Cohérence | 88 | 252 |
| **Proposée** | **106** | **270** |

- Par rapport au code, la phrase des titres prend 46 signes. Mais la ligne à part du Pas de Côté disparaît. Au total, le texte gagne 41 signes et perd un paragraphe.
- Par rapport à la proposition de Cohérence : +18 signes (« Dans chaque cercle, » ajoute 20 signes ; le « y » retiré en enlève 2).

**Estimation de hauteur, non mesurée.** Hypothèse : une colonne d'environ 327 px de large (marges de 24 px), soit 38 à 42 signes par ligne à la taille de texte par défaut.
- Code actuel : environ 5 lignes, plus 1 ligne pour le paragraphe du Pas de Côté et son écart.
- Cohérence comme proposée : environ 7 lignes, en un seul paragraphe.
- L'écart avec le code serait donc de 0 à 1 ligne, soit environ 0 à 24 px.
- Les 18 signes de plus que Cohérence ne devraient pas ajouter de ligne. Cela dépend des coupures réelles.

**À mesurer avant la mise en ligne**, sur l'état le plus chargé : un compte Apple qui a au moins un cercle, donc avec les lignes des copies et d'Apple. Le mesurer en 375 × 667, sur l'iPhone et dans Chrome sur Android. Si l'écran déborde, on suit l'ordre de D-112 : resserrer d'abord. On ne coupe pas « Dans chaque cercle », qui est la raison de la réécriture. On revient vers UX pour toute autre coupe.

## Décisions antérieures touchées

- **D-117 point 1 g, décidé par délégation et renversable : sa lettre change.** La phrase commence par « Dans chaque cercle, », le « y » disparaît et « , tant que quelqu’un y est encore » s'ajoute. Il faut l'écrire dans le journal. La raison de ce point, « les deux confirmations disent les titres avec les mêmes mots », ne vaut plus qu'à moitié. Les deux écrans gardent « titres passés » et « sous « un ancien membre » ». « Quitter » dit le cercle vide par sa propre ligne, et « Tout effacer ? » par la demi-phrase. Cohérence a déjà jugé cet écart acceptable, à condition de le nommer.
- **D-121 point 2 : appliqué, pas modifié.**
- **D-117 point 4 b (sans cercle), D-045 point 2 et `docs/produit.md` §5 (« Réglages ») : ils tiennent.**
- **D-112 : à mesurer**, comme dit plus haut.
- Côté construction : la clé `REGLAGES.effacer.pasDeCote` (« Si tu as un Pas de Côté, il est effacé. ») ne s'affiche plus sur cet écran. Elle est fondue dans le texte, comme le prévoyait déjà le point 1 g. Je l'ai vue dans une recherche, à la ligne 113 de `jeu/public/textes/reglages.js`, sans ouvrir le fichier. L'apostrophe de « quelqu’un » doit être la même que sur la page.

## Limites

- **Rien n'est mesuré.** Le nombre de lignes et de pixels est une estimation. Je n'ai trouvé aucune mesure de cet écran dans les rapports.
- **À essayer avec de vraies personnes**, en reprenant les questions de Juridique et de Cohérence :
  - Un joueur qui a deux cercles, dont un où il est seul, comprend-il que ses titres de ce cercle partent ?
  - « tant que quelqu’un y est encore » fait-il comprendre que ses titres peuvent partir plus tard, à cause du geste d'un autre ?
  - « Dans chaque cercle, tes titres passés restent » est-il lu par erreur comme « tes titres vont dans tous tes cercles » ? Je n'y crois pas, mais ce n'est pas vérifié.
- **Ce que l'écran ne dit pas au dernier membre** : son cercle est effacé, avec les titres des anciens membres. D-121 point 2 ne demande cet avertissement que sur l'écran de départ, et Juridique juge le risque minime. Je n'ajoute rien, pour garder l'écran court.
- **Ce qui reste hors de cet écran** :
  - L'écran « Quitter » garde les mots du porteur (D-121 point 1), sans « tant que ». Je n'y touche pas.
  - « quelqu’un » compte-t-il les membres en pause ? Cette question est laissée ouverte par D-118 et D-121, « Ne décide pas ».
  - L'effacement après 12 mois sans ouverture efface-t-il le cercle qu'il laisse vide ? Cohérence garde cette réserve, et elle vaut aussi pour cette phrase.
- **Ce que je n'ai pas lu** : rien sous `jeu/textes/` ni sous `docs/essai/`, comme le brief le demandait. Je n'ai lu `docs/decisions.md` que sur les entrées citées : D-112, D-117 points 1 f, 1 g et 4 b, D-121. Je n'ai lu ni `docs/projet.md` ni `docs/vision.md`, pour tenir les 6 minutes.
